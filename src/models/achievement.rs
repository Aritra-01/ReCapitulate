//! Achievement models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "snake_case")]
pub enum AchievementCriteria {
    QuestionsAttempted,
    Streak,
    Accuracy,
    TopicMastery,
    MockTestScore,
    QuestionsCorrect,
    PerfectQuiz,
    EarlyBird,
    NightOwl,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "lowercase")]
pub enum AchievementRarity {
    Common,
    Rare,
    Epic,
    Legendary,
}

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct Achievement {
    pub id: String,
    pub code: String,
    pub name: String,
    pub description: Option<String>,
    pub icon: Option<String>,
    pub criteria_type: AchievementCriteria,
    pub criteria_value: i32,
    pub rarity: AchievementRarity,
    pub xp_reward: i32,
    pub created_at: DateTime<Utc>,
}

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct UserAchievement {
    pub id: String,
    pub user_id: String,
    pub achievement_id: String,
    pub earned_at: DateTime<Utc>,
}

#[derive(Debug, Serialize)]
pub struct AchievementWithStatus {
    #[serde(flatten)]
    pub achievement: Achievement,
    pub is_earned: bool,
    pub earned_at: Option<DateTime<Utc>>,
    pub progress: Option<i32>,
    pub progress_max: Option<i32>,
}

impl Achievement {
    pub fn new(
        code: String,
        name: String,
        criteria_type: AchievementCriteria,
        criteria_value: i32,
    ) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            code,
            name,
            description: None,
            icon: None,
            criteria_type,
            criteria_value,
            rarity: AchievementRarity::Common,
            xp_reward: 0,
            created_at: now,
        }
    }
}
