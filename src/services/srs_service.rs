//! Spaced Repetition Service

use crate::db::DbPool;
use crate::models::srs::{SRSReviewRequest, SRSReviewResponse, SRSStats, UserQuestionSRS};
use anyhow::Result;
use chrono::{Duration, Utc};

#[derive(sqlx::FromRow)]
struct UserQuestionSRSWithQuestion {
    #[sqlx(flatten)]
    srs: UserQuestionSRS,
    question_text: String,
    subject_id: String,
}

pub struct SRSService {
    pool: DbPool,
}

impl SRSService {
    pub fn new(pool: DbPool) -> Self {
        Self { pool }
    }

    /// Record a review for a question
    pub async fn record_review(
        &self,
        user_id: &str,
        question_id: &str,
        quality: i32,
    ) -> Result<SRSReviewResponse> {
        let mut srs = self.get_or_create(user_id, question_id).await?;
        srs.review(quality);

        // Upsert
        sqlx::query(
            r#"INSERT INTO user_question_srs (id, user_id, question_id, easiness_factor, interval_days, repetitions, next_review_date, last_review_date, last_quality, created_at, updated_at)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
               ON CONFLICT(user_id, question_id) DO UPDATE SET
                   easiness_factor = excluded.easiness_factor,
                   interval_days = excluded.interval_days,
                   repetitions = excluded.repetitions,
                   next_review_date = excluded.next_review_date,
                   last_review_date = excluded.last_review_date,
                   last_quality = excluded.last_quality,
                   updated_at = excluded.updated_at"#
        )
        .bind(&srs.id)
        .bind(&srs.user_id)
        .bind(&srs.question_id)
        .bind(srs.easiness_factor)
        .bind(srs.interval_days)
        .bind(srs.repetitions)
        .bind(srs.next_review_date)
        .bind(srs.last_review_date)
        .bind(srs.last_quality)
        .bind(srs.created_at)
        .bind(srs.updated_at)
        .execute(&self.pool)
        .await?;

        // Get due count
        let due_count: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_question_srs WHERE user_id = $1 AND next_review_date <= $2",
        )
        .bind(user_id)
        .bind(Utc::now())
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        Ok(SRSReviewResponse {
            question_id: question_id.to_string(),
            easiness_factor: srs.easiness_factor,
            interval_days: srs.interval_days,
            repetitions: srs.repetitions,
            next_review_date: srs.next_review_date,
            due_count: due_count as i32,
        })
    }

    /// Get or create SRS record
    async fn get_or_create(&self, user_id: &str, question_id: &str) -> Result<UserQuestionSRS> {
        let srs = sqlx::query_as::<_, UserQuestionSRS>(
            "SELECT * FROM user_question_srs WHERE user_id = $1 AND question_id = $2",
        )
        .bind(user_id)
        .bind(question_id)
        .fetch_optional(&self.pool)
        .await?;

        if let Some(s) = srs {
            Ok(s)
        } else {
            Ok(UserQuestionSRS::new(
                user_id.to_string(),
                question_id.to_string(),
            ))
        }
    }

    /// Get questions due for review
    pub async fn get_due_questions(
        &self,
        user_id: &str,
        limit: i32,
    ) -> Result<Vec<SRSReviewResponse>> {
        // Get total due count once (avoids N+1 query)
        let due_count: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_question_srs WHERE user_id = $1 AND next_review_date <= $2",
        )
        .bind(user_id)
        .bind(Utc::now())
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let rows = sqlx::query_as::<_, UserQuestionSRSWithQuestion>(
            r#"SELECT uqs.*, q.question_text, q.subject_id
               FROM user_question_srs uqs
               JOIN questions q ON q.id = uqs.question_id
               WHERE uqs.user_id = $1 AND uqs.next_review_date <= $2
               ORDER BY uqs.next_review_date ASC
               LIMIT $3"#,
        )
        .bind(user_id)
        .bind(Utc::now())
        .bind(limit as i64)
        .fetch_all(&self.pool)
        .await?;

        let mut results = Vec::new();
        for row in rows {
            let srs = row.srs;

            results.push(SRSReviewResponse {
                question_id: srs.question_id,
                easiness_factor: srs.easiness_factor,
                interval_days: srs.interval_days,
                repetitions: srs.repetitions,
                next_review_date: srs.next_review_date,
                due_count: due_count as i32,
            });
        }

        Ok(results)
    }

    /// Get SRS statistics
    pub async fn get_stats(&self, user_id: &str) -> Result<SRSStats> {
        let due_today: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_question_srs WHERE user_id = $1 AND next_review_date <= $2",
        )
        .bind(user_id)
        .bind(Utc::now())
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let due_this_week: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_question_srs WHERE user_id = $1 AND next_review_date <= $2",
        )
        .bind(user_id)
        .bind(Utc::now() + Duration::days(7))
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let total_reviewed: i64 = sqlx::query_scalar(
            "SELECT COUNT(*) FROM user_question_srs WHERE user_id = $1 AND repetitions > 0",
        )
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(0);

        let avg_easiness: f64 = sqlx::query_scalar(
            "SELECT AVG(easiness_factor) FROM user_question_srs WHERE user_id = $1 AND repetitions > 0"
        )
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(2.5);

        // Retention rate = questions with quality >= 3 / total reviews
        let retention_rate: f64 = sqlx::query_scalar(
            "SELECT CASE WHEN COUNT(*) > 0 THEN CAST(SUM(CASE WHEN last_quality >= 3 THEN 1 ELSE 0 END) AS REAL) / COUNT(*) ELSE 1.0 END
             FROM user_question_srs WHERE user_id = $1 AND last_quality IS NOT NULL"
        )
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .unwrap_or(1.0);

        Ok(SRSStats {
            due_today,
            due_this_week,
            total_reviewed,
            average_easiness: avg_easiness,
            retention_rate,
        })
    }

    /// Reset SRS for a question (e.g., after relearning)
    pub async fn reset_question(&self, user_id: &str, question_id: &str) -> Result<bool> {
        let result =
            sqlx::query("DELETE FROM user_question_srs WHERE user_id = $1 AND question_id = $2")
                .bind(user_id)
                .bind(question_id)
                .execute(&self.pool)
                .await?;
        Ok(result.rows_affected() > 0)
    }
}
