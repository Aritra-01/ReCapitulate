//! Spaced Repetition System (SM-2) models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct UserQuestionSRS {
    pub id: String,
    pub user_id: String,
    pub question_id: String,
    pub easiness_factor: f64,
    pub interval_days: i32,
    pub repetitions: i32,
    pub next_review_date: DateTime<Utc>,
    pub last_review_date: Option<DateTime<Utc>>,
    pub last_quality: Option<i32>, // 0-5
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct SRSReviewRequest {
    pub question_id: String,
    pub quality: i32, // 0-5: 0=complete blackout, 5=perfect recall
}

#[derive(Debug, Serialize)]
pub struct SRSReviewResponse {
    pub question_id: String,
    pub easiness_factor: f64,
    pub interval_days: i32,
    pub repetitions: i32,
    pub next_review_date: DateTime<Utc>,
    pub due_count: i32,
}

#[derive(Debug, Serialize)]
pub struct SRSStats {
    pub due_today: i64,
    pub due_this_week: i64,
    pub total_reviewed: i64,
    pub average_easiness: f64,
    pub retention_rate: f64,
}

impl UserQuestionSRS {
    pub fn new(user_id: String, question_id: String) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            user_id,
            question_id,
            easiness_factor: 2.5,
            interval_days: 0,
            repetitions: 0,
            next_review_date: now,
            last_review_date: None,
            last_quality: None,
            created_at: now,
            updated_at: now,
        }
    }

    /// SM-2 Algorithm implementation
    /// quality: 0-5 (0=complete blackout, 5=perfect recall)
    pub fn review(&mut self, quality: i32) {
        self.last_review_date = Some(Utc::now());
        self.last_quality = Some(quality);

        // SM-2 algorithm
        if quality >= 3 {
            if self.repetitions == 0 {
                self.interval_days = 1;
            } else if self.repetitions == 1 {
                self.interval_days = 6;
            } else {
                self.interval_days =
                    (self.interval_days as f64 * self.easiness_factor).round() as i32;
            }
            self.repetitions += 1;
        } else {
            self.repetitions = 0;
            self.interval_days = 1;
        }

        // Update easiness factor
        self.easiness_factor = self.easiness_factor
            + (0.1 - (5 - quality) as f64 * (0.08 + (5 - quality) as f64 * 0.02));

        if self.easiness_factor < 1.3 {
            self.easiness_factor = 1.3;
        }

        self.next_review_date = Utc::now() + chrono::Duration::days(self.interval_days as i64);
        self.updated_at = Utc::now();
    }
}
