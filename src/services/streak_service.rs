//! Streak Service

use crate::db::DbPool;
use crate::models::streak::{UserStreak, StreakInfo};
use anyhow::Result;
use ulid::Ulid;
use chrono::{Utc, NaiveDate, Duration};
use sqlx::Row;

pub struct StreakService {
    pool: DbPool,
}

impl StreakService {
    pub fn new(pool: DbPool) -> Self {
        Self { pool }
    }

    /// Record activity for today
    pub async fn record_activity(&self, user_id: &str) -> Result<()> {
        let today = Utc::now().date_naive();
        let mut streak = self.get_or_create(user_id).await?;
        streak.record_activity(today);
        self.upsert(&streak).await
    }

    /// Get streak info for user
    pub async fn get_streak_info(&self, user_id: &str) -> Result<StreakInfo> {
        let streak = self.get_or_create(user_id).await?;
        let today = Utc::now().date_naive();
        let is_active_today = streak.last_activity_date == Some(today);

        Ok(StreakInfo {
            current_streak: streak.current_streak,
            longest_streak: streak.longest_streak,
            total_active_days: streak.total_active_days,
            last_activity_date: streak.last_activity_date,
            is_active_today,
            streak_saved: streak.current_streak > 0 && is_active_today,
        })
    }

    /// Check if streak is active today
    pub async fn is_active_today(&self, user_id: &str) -> Result<bool> {
        let info = self.get_streak_info(user_id).await?;
        Ok(info.is_active_today)
    }

    /// Get or create streak record
    async fn get_or_create(&self, user_id: &str) -> Result<UserStreak> {
        let streak = sqlx::query_as::<_, UserStreak>(
            "SELECT * FROM user_streaks WHERE user_id = $1"
        )
        .bind(user_id)
        .fetch_optional(&self.pool)
        .await?;

        if let Some(s) = streak {
            Ok(s)
        } else {
            Ok(UserStreak::new(user_id.to_string()))
        }
    }

    /// Upsert streak
    async fn upsert(&self, streak: &UserStreak) -> Result<()> {
        sqlx::query(
            r#"INSERT INTO user_streaks (id, user_id, current_streak, longest_streak, last_activity_date, total_active_days, created_at, updated_at)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
               ON CONFLICT(user_id) DO UPDATE SET
                   current_streak = excluded.current_streak,
                   longest_streak = excluded.longest_streak,
                   last_activity_date = excluded.last_activity_date,
                   total_active_days = excluded.total_active_days,
                   updated_at = excluded.updated_at"#
        )
        .bind(&streak.id)
        .bind(&streak.user_id)
        .bind(streak.current_streak)
        .bind(streak.longest_streak)
        .bind(streak.last_activity_date)
        .bind(streak.total_active_days)
        .bind(streak.created_at)
        .bind(streak.updated_at)
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    /// Get leaderboard
    pub async fn get_leaderboard(&self, limit: i64) -> Result<Vec<StreakLeaderboardEntry>> {
        let rows = sqlx::query(
            r#"SELECT us.user_id, us.current_streak, us.longest_streak, us.total_active_days, u.full_name, u.avatar_url
               FROM user_streaks us
               JOIN users u ON u.id = us.user_id
               ORDER BY us.current_streak DESC, us.longest_streak DESC
               LIMIT $1"#
        )
        .bind(limit)
        .fetch_all(&self.pool)
        .await?;

        let mut results = Vec::new();
        for row in rows {
            results.push(StreakLeaderboardEntry {
                user_id: row.try_get("user_id")?,
                full_name: row.try_get("full_name")?,
                avatar_url: row.try_get("avatar_url")?,
                current_streak: row.try_get("current_streak")?,
                longest_streak: row.try_get("longest_streak")?,
                total_active_days: row.try_get("total_active_days")?,
            });
        }
        Ok(results)
    }
}

#[derive(Debug, serde::Serialize)]
pub struct StreakLeaderboardEntry {
    pub user_id: String,
    pub full_name: Option<String>,
    pub avatar_url: Option<String>,
    pub current_streak: i32,
    pub longest_streak: i32,
    pub total_active_days: i32,
}