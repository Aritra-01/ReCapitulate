//! Question Note models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct QuestionNote {
    pub id: String,
    pub user_id: String,
    pub question_id: String,
    pub content: String,
    pub is_private: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
#[allow(dead_code)]
pub struct CreateNoteRequest {
    pub question_id: String,
    #[validate(length(min = 1))]
    pub content: String,
    pub is_private: Option<bool>,
}

#[derive(Debug, Deserialize, Validate, Default)]
pub struct UpdateNoteRequest {
    #[validate(length(min = 1))]
    pub content: Option<String>,
    pub is_private: Option<bool>,
}

impl QuestionNote {
    pub fn new(user_id: String, question_id: String, content: String) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            user_id,
            question_id,
            content,
            is_private: true,
            created_at: now,
            updated_at: now,
        }
    }
}
