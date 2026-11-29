//! Bookmark models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct Bookmark {
    pub id: String,
    pub user_id: String,
    pub question_id: String,
    pub note: Option<String>,
    pub created_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
pub struct CreateBookmarkRequest {
    pub question_id: String,
    pub note: Option<String>,
}

impl Bookmark {
    pub fn new(user_id: String, question_id: String) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            user_id,
            question_id,
            note: None,
            created_at: now,
        }
    }
}
