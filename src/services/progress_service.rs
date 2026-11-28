//! Progress Service

use crate::db::DbPool;
use crate::models::progress::{UserProgress, SubjectProgress, TopicProgress, ExamProgress};
use crate::models::question::Question;
use anyhow::Result;
use ulid::Ulid;
use chrono::Utc;
use sqlx::Row;
use std::sync::Arc;

#[derive(sqlx::FromRow)]
struct UserProgressWithSubject {
    #[sqlx(flatten)]
    progress: UserProgress,
    subject_name: String,
    subject_slug: String,
}

#[derive(sqlx::FromRow)]
struct UserProgressWithTopic {
    #[sqlx(flatten)]
    progress: UserProgress,
    topic_name: String,
    topic_slug: String,
}

#[derive(sqlx::FromRow)]
struct UserProgressWithExam {
    #[sqlx(flatten)]
    progress: UserProgress,
    exam_name: String,
    exam_slug: String,
}

pub struct ProgressService {
    pool: DbPool,
}

impl ProgressService {
    pub fn new(pool: DbPool) -> Self {
        Self { pool }
    }

    /// Update progress when a question is attempted
    pub async fn update_on_question_attempt(
        &self,
        user_id: &str,
        question: &Question,
        is_correct: bool,
        time_seconds: i32,
    ) -> Result<()> {
        // Update subject progress (subject_id is required, not Option)
        self.update_subject_progress(user_id, &question.subject_id, is_correct, time_seconds).await?;

        // Update topic progress
        if let Some(topic_id) = question.topic_id.as_deref() {
            self.update_topic_progress(user_id, topic_id, is_correct, time_seconds).await?;
        }

        // Update exam progress
        if let Some(exam_id) = question.exam_id.as_deref() {
            self.update_exam_progress(user_id, exam_id, is_correct, time_seconds).await?;
        }

        Ok(())
    }

    async fn update_subject_progress(
        &self,
        user_id: &str,
        subject_id: &str,
        is_correct: bool,
        time_seconds: i32,
    ) -> Result<()> {
        let mut progress = self.get_or_create_progress(user_id, Some(subject_id), None, None).await?;

        progress.total_questions += 1;
        progress.attempted_questions += 1;
        if is_correct {
            progress.correct_questions += 1;
        }

        if progress.attempted_questions > 0 {
            progress.mastery_level = progress.correct_questions as f64 / progress.attempted_questions as f64;
        }

        let total_time = progress.average_time_seconds.unwrap_or(0.0) * (progress.attempted_questions - 1) as f64;
        progress.average_time_seconds = Some((total_time + time_seconds as f64) / progress.attempted_questions as f64);

        progress.last_practiced = Some(Utc::now());
        progress.updated_at = Utc::now();

        self.upsert_progress(&progress).await
    }

    async fn update_topic_progress(
        &self,
        user_id: &str,
        topic_id: &str,
        is_correct: bool,
        time_seconds: i32,
    ) -> Result<()> {
        let mut progress = self.get_or_create_progress(user_id, None, Some(topic_id), None).await?;

        progress.total_questions += 1;
        progress.attempted_questions += 1;
        if is_correct {
            progress.correct_questions += 1;
        }

        if progress.attempted_questions > 0 {
            progress.mastery_level = progress.correct_questions as f64 / progress.attempted_questions as f64;
        }

        let total_time = progress.average_time_seconds.unwrap_or(0.0) * (progress.attempted_questions - 1) as f64;
        progress.average_time_seconds = Some((total_time + time_seconds as f64) / progress.attempted_questions as f64);

        progress.last_practiced = Some(Utc::now());
        progress.updated_at = Utc::now();

        self.upsert_progress(&progress).await
    }

    async fn update_exam_progress(
        &self,
        user_id: &str,
        exam_id: &str,
        is_correct: bool,
        time_seconds: i32,
    ) -> Result<()> {
        let mut progress = self.get_or_create_progress(user_id, None, None, Some(exam_id)).await?;

        progress.total_questions += 1;
        progress.attempted_questions += 1;
        if is_correct {
            progress.correct_questions += 1;
        }

        if progress.attempted_questions > 0 {
            progress.mastery_level = progress.correct_questions as f64 / progress.attempted_questions as f64;
        }

        let total_time = progress.average_time_seconds.unwrap_or(0.0) * (progress.attempted_questions - 1) as f64;
        progress.average_time_seconds = Some((total_time + time_seconds as f64) / progress.attempted_questions as f64);

        progress.last_practiced = Some(Utc::now());
        progress.updated_at = Utc::now();

        self.upsert_progress(&progress).await
    }

    async fn get_or_create_progress(
        &self,
        user_id: &str,
        subject_id: Option<&str>,
        topic_id: Option<&str>,
        exam_id: Option<&str>,
    ) -> Result<UserProgress> {
        let mut query = String::from("SELECT * FROM user_progress WHERE user_id = ?");
        let mut params = vec![user_id];

        if let Some(sid) = subject_id {
            query.push_str(" AND subject_id = ?");
            params.push(sid);
        }
        if let Some(tid) = topic_id {
            query.push_str(" AND topic_id = ?");
            params.push(tid);
        }
        if let Some(eid) = exam_id {
            query.push_str(" AND exam_id = ?");
            params.push(eid);
        }

        // Try to find existing
        let progress: Option<UserProgress> = sqlx::query_as(
            "SELECT * FROM user_progress WHERE user_id = $1 AND
            ($2 IS NULL OR subject_id = $2) AND
            ($3 IS NULL OR topic_id = $3) AND
            ($4 IS NULL OR exam_id = $4)"
        )
        .bind(user_id)
        .bind(subject_id)
        .bind(topic_id)
        .bind(exam_id)
        .fetch_optional(&self.pool)
        .await?;

        if let Some(p) = progress {
            Ok(p)
        } else {
            // Create new
            let mut p = UserProgress::new(user_id.to_string());
            p.subject_id = subject_id.map(|s| s.to_string());
            p.topic_id = topic_id.map(|s| s.to_string());
            p.exam_id = exam_id.map(|s| s.to_string());
            Ok(p)
        }
    }

    async fn upsert_progress(&self, progress: &UserProgress) -> Result<()> {
        sqlx::query(
            r#"INSERT INTO user_progress (id, user_id, subject_id, topic_id, exam_id, total_questions, attempted_questions, correct_questions, mastery_level, average_time_seconds, last_practiced, created_at, updated_at)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
               ON CONFLICT(user_id, subject_id, topic_id, exam_id) DO UPDATE SET
                   total_questions = excluded.total_questions,
                   attempted_questions = excluded.attempted_questions,
                   correct_questions = excluded.correct_questions,
                   mastery_level = excluded.mastery_level,
                   average_time_seconds = excluded.average_time_seconds,
                   last_practiced = excluded.last_practiced,
                   updated_at = excluded.updated_at"#
        )
        .bind(&progress.id)
        .bind(&progress.user_id)
        .bind(&progress.subject_id)
        .bind(&progress.topic_id)
        .bind(&progress.exam_id)
        .bind(progress.total_questions)
        .bind(progress.attempted_questions)
        .bind(progress.correct_questions)
        .bind(progress.mastery_level)
        .bind(progress.average_time_seconds)
        .bind(progress.last_practiced)
        .bind(progress.created_at)
        .bind(progress.updated_at)
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    /// Get subject progress for a user
    pub async fn get_subject_progress(&self, user_id: &str) -> Result<Vec<SubjectProgress>> {
        let rows = sqlx::query_as::<_, UserProgressWithSubject>(
            r#"SELECT up.*, s.name as subject_name, s.slug as subject_slug
               FROM user_progress up
               JOIN subjects s ON s.id = up.subject_id
               WHERE up.user_id = $1 AND up.subject_id IS NOT NULL
               ORDER BY up.mastery_level DESC"#
        )
        .bind(user_id)
        .fetch_all(&self.pool)
        .await?;

        let mut results = Vec::new();
        for row in rows {
            let progress = row.progress;
            let subject_id = progress.subject_id.clone().unwrap();
            // Get topic progress for this subject
            let topics = self.get_topic_progress(user_id, &subject_id).await?;

            results.push(SubjectProgress {
                subject_id: subject_id.clone(),
                subject_name: row.subject_name,
                subject_slug: row.subject_slug,
                total_questions: progress.total_questions as i64,
                attempted: progress.attempted_questions as i64,
                correct: progress.correct_questions as i64,
                mastery: progress.mastery_level,
                topics,
            });
        }
        Ok(results)
    }

    /// Get topic progress for a subject
    async fn get_topic_progress(&self, user_id: &str, subject_id: &str) -> Result<Vec<TopicProgress>> {
        let rows = sqlx::query_as::<_, UserProgressWithTopic>(
            r#"SELECT up.*, t.name as topic_name, t.slug as topic_slug
               FROM user_progress up
               JOIN topics t ON t.id = up.topic_id
               WHERE up.user_id = $1 AND up.subject_id = $2 AND up.topic_id IS NOT NULL
               ORDER BY up.mastery_level DESC"#
        )
        .bind(user_id)
        .bind(subject_id)
        .fetch_all(&self.pool)
        .await?;

        let mut results = Vec::new();
        for row in rows {
            let progress = row.progress;

            results.push(TopicProgress {
                topic_id: progress.topic_id.unwrap().clone(),
                topic_name: row.topic_name,
                topic_slug: row.topic_slug,
                total_questions: progress.total_questions as i64,
                attempted: progress.attempted_questions as i64,
                correct: progress.correct_questions as i64,
                mastery: progress.mastery_level,
            });
        }
        Ok(results)
    }

    /// Get exam progress
    pub async fn get_exam_progress(&self, user_id: &str) -> Result<Vec<ExamProgress>> {
        let rows = sqlx::query_as::<_, UserProgressWithExam>(
            r#"SELECT up.*, e.name as exam_name, e.slug as exam_slug
               FROM user_progress up
               JOIN exams e ON e.id = up.exam_id
               WHERE up.user_id = $1 AND up.exam_id IS NOT NULL
               ORDER BY up.mastery_level DESC"#
        )
        .bind(user_id)
        .fetch_all(&self.pool)
        .await?;

        let mut results = Vec::new();
        for row in rows {
            let progress = row.progress;
            let exam_name = row.exam_name;
            let exam_slug = row.exam_slug;
            let exam_id = progress.exam_id.clone().unwrap();

            let subjects = self.get_subject_progress_for_exam(user_id, &exam_id).await?;

            // Get mock test stats
            let mock_tests_taken: i64 = sqlx::query_scalar(
                "SELECT COUNT(*) FROM quiz_sessions WHERE user_id = $1 AND exam_id = $2 AND session_type = $3 AND status = $4"
            )
            .bind(user_id)
            .bind(&exam_id)
            .bind(crate::models::quiz_session::SessionType::MockTest as i32)
            .bind(crate::models::quiz_session::SessionStatus::Completed as i32)
            .fetch_one(&self.pool)
            .await
            .unwrap_or(0);

            let avg_score: f64 = sqlx::query_scalar(
                "SELECT AVG(percentage) FROM quiz_sessions WHERE user_id = $1 AND exam_id = $2 AND session_type = $3 AND status = $4"
            )
            .bind(user_id)
            .bind(&exam_id)
            .bind(crate::models::quiz_session::SessionType::MockTest as i32)
            .bind(crate::models::quiz_session::SessionStatus::Completed as i32)
            .fetch_one(&self.pool)
            .await
            .unwrap_or(0.0);

            let best_score: f64 = sqlx::query_scalar(
                "SELECT MAX(percentage) FROM quiz_sessions WHERE user_id = $1 AND exam_id = $2 AND session_type = $3 AND status = $4"
            )
            .bind(user_id)
            .bind(&exam_id)
            .bind(crate::models::quiz_session::SessionType::MockTest as i32)
            .bind(crate::models::quiz_session::SessionStatus::Completed as i32)
            .fetch_one(&self.pool)
            .await
            .unwrap_or(0.0);

            results.push(ExamProgress {
                exam_id: exam_id.clone(),
                exam_name,
                exam_slug,
                total_questions: progress.total_questions as i64,
                attempted: progress.attempted_questions as i64,
                correct: progress.correct_questions as i64,
                mastery: progress.mastery_level,
                mock_tests_taken,
                average_score: avg_score,
                best_score,
                subjects,
            });
        }
        Ok(results)
    }

    async fn get_subject_progress_for_exam(&self, user_id: &str, exam_id: &str) -> Result<Vec<SubjectProgress>> {
        let rows = sqlx::query_as::<_, UserProgressWithSubject>(
            r#"SELECT up.*, s.name as subject_name, s.slug as subject_slug
               FROM user_progress up
               JOIN subjects s ON s.id = up.subject_id
               WHERE up.user_id = $1 AND up.exam_id = $2 AND up.subject_id IS NOT NULL
               ORDER BY up.mastery_level DESC"#
        )
        .bind(user_id)
        .bind(exam_id)
        .fetch_all(&self.pool)
        .await?;

        let mut results = Vec::new();
        for row in rows {
            let progress = row.progress;
            let subject_name = row.subject_name;
            let subject_slug = row.subject_slug;
            let subject_id = progress.subject_id.clone().unwrap();

            let topics = self.get_topic_progress(user_id, &subject_id).await?;

            results.push(SubjectProgress {
                subject_id: subject_id.clone(),
                subject_name,
                subject_slug,
                total_questions: progress.total_questions as i64,
                attempted: progress.attempted_questions as i64,
                correct: progress.correct_questions as i64,
                mastery: progress.mastery_level,
                topics,
            });
        }
        Ok(results)
    }
}