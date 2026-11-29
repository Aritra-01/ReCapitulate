//! Achievement Service

use crate::db::DbPool;
use crate::models::achievement::{
    Achievement, AchievementCriteria, AchievementWithStatus, UserAchievement,
};
use anyhow::Result;
use chrono::Utc;
use sqlx::Row;
use std::sync::Arc;
use ulid::Ulid;

pub struct AchievementService {
    pool: DbPool,
}

impl AchievementService {
    pub fn new(pool: DbPool) -> Self {
        Self { pool }
    }

    /// Check and award achievements for a user
    pub async fn check_and_award(&self, user_id: &str) -> Result<Vec<Achievement>> {
        let mut awarded = Vec::new();

        // Get user stats
        let stats = self.get_user_stats(user_id).await?;

        // Check each achievement criteria
        let achievements = self.get_all_achievements().await?;

        for achievement in achievements {
            if self.is_earned(user_id, &achievement).await? {
                continue; // Already earned
            }

            let earned = match achievement.criteria_type {
                AchievementCriteria::QuestionsAttempted => {
                    stats.questions_attempted >= achievement.criteria_value as i64
                }
                AchievementCriteria::Streak => {
                    stats.current_streak as i64 >= achievement.criteria_value as i64
                }
                AchievementCriteria::Accuracy => {
                    if stats.questions_attempted >= 50 {
                        stats.accuracy * 100.0 >= achievement.criteria_value as f64
                    } else {
                        false
                    }
                }
                AchievementCriteria::TopicMastery => {
                    stats.mastered_topics >= achievement.criteria_value as i64
                }
                AchievementCriteria::MockTestScore => {
                    stats.best_mock_score >= achievement.criteria_value as f64
                }
                AchievementCriteria::QuestionsCorrect => {
                    stats.questions_correct >= achievement.criteria_value as i64
                }
                AchievementCriteria::PerfectQuiz => {
                    stats.perfect_quizzes >= achievement.criteria_value as i64
                }
                AchievementCriteria::EarlyBird => {
                    stats.early_bird_sessions >= achievement.criteria_value as i64
                }
                AchievementCriteria::NightOwl => {
                    stats.night_owl_sessions >= achievement.criteria_value as i64
                }
            };

            if earned {
                self.award_achievement(user_id, &achievement).await?;
                awarded.push(achievement);
            }
        }

        Ok(awarded)
    }

    /// Get all achievements with earned status
    pub async fn get_user_achievements(&self, user_id: &str) -> Result<Vec<AchievementWithStatus>> {
        let all_achievements = self.get_all_achievements().await?;
        let earned_ids = self.get_earned_achievement_ids(user_id).await?;

        let mut results = Vec::new();
        for achievement in all_achievements {
            let is_earned = earned_ids.contains(&achievement.id);
            let earned_at = if is_earned {
                sqlx::query_scalar::<_, chrono::DateTime<Utc>>(
                    "SELECT earned_at FROM user_achievements WHERE user_id = $1 AND achievement_id = $2"
                )
                .bind(user_id)
                .bind(&achievement.id)
                .fetch_optional(&self.pool)
                .await?
            } else {
                None
            };

            // Calculate progress
            let (progress, progress_max) = self.calculate_progress(user_id, &achievement).await?;

            results.push(AchievementWithStatus {
                achievement,
                is_earned,
                earned_at,
                progress: Some(progress),
                progress_max: Some(progress_max),
            });
        }

        Ok(results)
    }

    /// Get user stats for achievement checking
    async fn get_user_stats(&self, user_id: &str) -> Result<UserStats> {
        let questions_attempted: i64 =
            sqlx::query_scalar("SELECT COUNT(*) FROM user_question_attempts WHERE user_id = $1")
                .bind(user_id)
                .fetch_one(&self.pool)
                .await
                .unwrap_or(0);

        let questions_correct: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_question_attempts WHERE user_id = $1 AND is_correct = TRUE",
        )
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let accuracy = if questions_attempted > 0 {
            questions_correct as f64 / questions_attempted as f64
        } else {
            0.0
        };

        let current_streak: i32 =
            sqlx::query_scalar("SELECT current_streak FROM user_streaks WHERE user_id = $1")
                .bind(user_id)
                .fetch_optional(&self.pool)
                .await
                .unwrap_or(Some(0))
                .unwrap_or(0);

        let mastered_topics: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_progress WHERE user_id = $1 AND mastery_level >= 0.8 AND topic_id IS NOT NULL"
        )
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let best_mock_score: f64 = sqlx::query_scalar(
            "SELECT MAX(percentage) FROM quiz_sessions WHERE user_id = $1 AND session_type = $2 AND status = $3"
        )
        .bind(user_id)
        .bind(crate::models::quiz_session::SessionType::MockTest as i32)
        .bind(crate::models::quiz_session::SessionStatus::Completed as i32)
        .fetch_optional(&self.pool)
        .await?
        .flatten()
        .unwrap_or(0.0);

        let perfect_quizzes: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM quiz_sessions WHERE user_id = $1 AND session_type = $2 AND status = $3 AND percentage = 100"
        )
        .bind(user_id)
        .bind(crate::models::quiz_session::SessionType::MockTest as i32)
        .bind(crate::models::quiz_session::SessionStatus::Completed as i32)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let early_bird_sessions: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM quiz_sessions WHERE user_id = $1 AND CAST(strftime('%H', started_at) AS INTEGER) < 6"
        )
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let night_owl_sessions: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM quiz_sessions WHERE user_id = $1 AND CAST(strftime('%H', started_at) AS INTEGER) >= 23"
        )
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        Ok(UserStats {
            questions_attempted,
            questions_correct,
            accuracy,
            current_streak,
            mastered_topics,
            best_mock_score,
            perfect_quizzes,
            early_bird_sessions,
            night_owl_sessions,
        })
    }

    async fn get_all_achievements(&self) -> Result<Vec<Achievement>> {
        let achievements = sqlx::query_as::<_, Achievement>(
            "SELECT * FROM achievements ORDER BY rarity, criteria_value",
        )
        .fetch_all(&self.pool)
        .await?;
        Ok(achievements)
    }

    async fn get_earned_achievement_ids(&self, user_id: &str) -> Result<Vec<String>> {
        let ids = sqlx::query_scalar::<_, String>(
            "SELECT achievement_id FROM user_achievements WHERE user_id = $1",
        )
        .bind(user_id)
        .fetch_all(&self.pool)
        .await?;
        Ok(ids)
    }

    async fn is_earned(&self, user_id: &str, achievement: &Achievement) -> Result<bool> {
        let count: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_achievements WHERE user_id = $1 AND achievement_id = $2",
        )
        .bind(user_id)
        .bind(&achievement.id)
        .fetch_one(&self.pool)
        .await?;
        Ok(count > 0)
    }

    async fn award_achievement(&self, user_id: &str, achievement: &Achievement) -> Result<()> {
        let user_achievement = UserAchievement {
            id: Ulid::new().to_string(),
            user_id: user_id.to_string(),
            achievement_id: achievement.id.clone(),
            earned_at: Utc::now(),
        };

        sqlx::query(
            "INSERT INTO user_achievements (id, user_id, achievement_id, earned_at) VALUES ($1, $2, $3, $4)"
        )
        .bind(&user_achievement.id)
        .bind(&user_achievement.user_id)
        .bind(&user_achievement.achievement_id)
        .bind(user_achievement.earned_at)
        .execute(&self.pool)
        .await?;

        Ok(())
    }

    async fn calculate_progress(
        &self,
        user_id: &str,
        achievement: &Achievement,
    ) -> Result<(i32, i32)> {
        let stats = self.get_user_stats(user_id).await?;

        let progress = match achievement.criteria_type {
            AchievementCriteria::QuestionsAttempted => {
                stats.questions_attempted.clamp(0, i32::MAX as i64) as i32
            }
            AchievementCriteria::Streak => stats.current_streak,
            AchievementCriteria::Accuracy => {
                if stats.questions_attempted >= 50 {
                    (stats.accuracy * 100.0).clamp(0.0, i32::MAX as f64) as i32
                } else {
                    0
                }
            }
            AchievementCriteria::TopicMastery => {
                stats.mastered_topics.clamp(0, i32::MAX as i64) as i32
            }
            AchievementCriteria::MockTestScore => {
                stats.best_mock_score.clamp(0.0, i32::MAX as f64) as i32
            }
            AchievementCriteria::QuestionsCorrect => {
                stats.questions_correct.clamp(0, i32::MAX as i64) as i32
            }
            AchievementCriteria::PerfectQuiz => {
                stats.perfect_quizzes.clamp(0, i32::MAX as i64) as i32
            }
            AchievementCriteria::EarlyBird => {
                stats.early_bird_sessions.clamp(0, i32::MAX as i64) as i32
            }
            AchievementCriteria::NightOwl => {
                stats.night_owl_sessions.clamp(0, i32::MAX as i64) as i32
            }
        };

        Ok((
            progress.min(achievement.criteria_value),
            achievement.criteria_value,
        ))
    }
}

struct UserStats {
    questions_attempted: i64,
    questions_correct: i64,
    accuracy: f64,
    current_streak: i32,
    mastered_topics: i64,
    best_mock_score: f64,
    perfect_quizzes: i64,
    early_bird_sessions: i64,
    night_owl_sessions: i64,
}
