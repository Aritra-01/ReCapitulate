//! Question Option models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct QuestionOption {
    pub id: String,
    pub question_id: String,
    pub option_text: String,
    pub is_correct: bool,
    pub sort_order: i32,
    pub explanation: Option<String>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
pub struct CreateQuestionOptionRequest {
    #[validate(length(min = 1))]
    pub option_text: String,
    pub is_correct: bool,
    pub sort_order: i32,
    pub explanation: Option<String>,
}

#[derive(Debug, Deserialize, Validate, Default)]
#[allow(dead_code)]
pub struct UpdateQuestionOptionRequest {
    #[validate(length(min = 1))]
    pub option_text: Option<String>,
    pub is_correct: Option<bool>,
    pub sort_order: Option<i32>,
    pub explanation: Option<String>,
}

impl QuestionOption {
    pub fn new(
        question_id: String,
        option_text: String,
        is_correct: bool,
        sort_order: i32,
    ) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            question_id,
            option_text,
            is_correct,
            sort_order,
            explanation: None,
            created_at: now,
            updated_at: now,
        }
    }
}
