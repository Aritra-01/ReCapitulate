//! User Streak models

use chrono::{DateTime, NaiveDate, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct UserStreak {
    pub id: String,
    pub user_id: String,
    pub current_streak: i32,
    pub longest_streak: i32,
    pub last_activity_date: Option<NaiveDate>,
    pub total_active_days: i32,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Serialize)]
pub struct StreakInfo {
    pub current_streak: i32,
    pub longest_streak: i32,
    pub total_active_days: i32,
    pub last_activity_date: Option<NaiveDate>,
    pub is_active_today: bool,
    pub streak_saved: bool,
}

impl UserStreak {
    pub fn new(user_id: String) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            user_id,
            current_streak: 0,
            longest_streak: 0,
            last_activity_date: None,
            total_active_days: 0,
            created_at: now,
            updated_at: now,
        }
    }

    #[allow(dead_code)]
    pub fn record_activity(&mut self, date: NaiveDate) {
        let yesterday = date - chrono::Duration::days(1);

        if self.last_activity_date == Some(date) {
            // Already recorded today
            return;
        }

        if self.last_activity_date == Some(yesterday) {
            // Continuing streak
            self.current_streak += 1;
        } else {
            // New streak
            self.current_streak = 1;
        }

        self.last_activity_date = Some(date);
        self.total_active_days += 1;

        if self.current_streak > self.longest_streak {
            self.longest_streak = self.current_streak;
        }

        self.updated_at = Utc::now();
    }
}
