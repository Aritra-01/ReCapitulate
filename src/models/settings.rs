//! User Settings models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
#[allow(dead_code)]
pub struct UserSettings {
    pub id: String,
    pub user_id: String,
    pub theme: String, // 'light', 'dark', 'system'
    pub language: String,
    pub notifications_enabled: bool,
    pub email_notifications: bool,
    pub daily_reminder_time: Option<String>, // HH:MM format
    pub preferred_exam_id: Option<String>,
    pub auto_advance: bool,
    pub show_explanation: bool,
    pub sound_enabled: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate, Default)]
#[allow(dead_code)]
pub struct UpdateSettingsRequest {
    #[validate(length(min = 1))]
    pub theme: Option<String>,
    #[validate(length(min = 2, max = 5))]
    pub language: Option<String>,
    pub notifications_enabled: Option<bool>,
    pub email_notifications: Option<bool>,
    #[validate(length(min = 5, max = 5))]
    pub daily_reminder_time: Option<String>,
    pub preferred_exam_id: Option<String>,
    pub auto_advance: Option<bool>,
    pub show_explanation: Option<bool>,
    pub sound_enabled: Option<bool>,
}

impl UserSettings {
    #[allow(dead_code)]
    pub fn new(user_id: String) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            user_id,
            theme: "system".to_string(),
            language: "en".to_string(),
            notifications_enabled: true,
            email_notifications: true,
            daily_reminder_time: None,
            preferred_exam_id: None,
            auto_advance: false,
            show_explanation: true,
            sound_enabled: true,
            created_at: now,
            updated_at: now,
        }
    }
}
