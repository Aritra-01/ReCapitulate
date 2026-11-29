//! User Question Attempt models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "snake_case")]
pub enum AttemptType {
    Practice,
    Quiz,
    MockTest,
    Pyq,
}

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct UserQuestionAttempt {
    pub id: String,
    pub user_id: String,
    pub question_id: String,
    pub attempt_type: AttemptType,
    pub session_id: Option<String>,
    pub selected_options: Option<String>, // JSON array of option IDs
    pub given_answer: Option<String>,
    pub is_correct: Option<bool>,
    pub time_spent_seconds: i32,
    pub marks_obtained: Option<f64>,
    pub created_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
#[allow(dead_code)]
pub struct CreateAttemptRequest {
    pub question_id: String,
    pub attempt_type: AttemptType,
    pub session_id: Option<String>,
    pub selected_options: Option<Vec<String>>,
    pub given_answer: Option<String>,
    pub time_spent_seconds: i32,
}

#[derive(Debug, Serialize)]
pub struct AttemptResult {
    pub is_correct: bool,
    pub correct_options: Vec<String>,
    pub explanation: Option<String>,
    pub marks_obtained: f64,
    pub time_spent_seconds: i32,
}

impl UserQuestionAttempt {
    pub fn new(user_id: String, question_id: String, attempt_type: AttemptType) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            user_id,
            question_id,
            attempt_type,
            session_id: None,
            selected_options: None,
            given_answer: None,
            is_correct: None,
            time_spent_seconds: 0,
            marks_obtained: None,
            created_at: now,
        }
    }

    #[allow(dead_code)]
    pub fn selected_options_vec(&self) -> Vec<String> {
        self.selected_options
            .as_ref()
            .and_then(|s| serde_json::from_str(s).ok())
            .unwrap_or_default()
    }

    pub fn set_selected_options(&mut self, options: Vec<String>) {
        self.selected_options = Some(serde_json::to_string(&options).unwrap_or_default());
    }
}
