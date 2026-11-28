//! Question models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;
use crate::models::QuestionOption;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "snake_case")]
pub enum QuestionType {
    Mcq,
    Msq,
    Numerical,
    Subjective,
    AssertionReason,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "lowercase")]
pub enum Difficulty {
    Easy,
    Medium,
    Hard,
}

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct Question {
    pub id: String,
    pub question_paper_id: Option<String>,
    pub subject_id: String,
    pub topic_id: Option<String>,
    pub exam_id: Option<String>,
    pub question_text: String,
    pub question_type: QuestionType,
    pub difficulty: Difficulty,
    pub marks: f64,
    pub negative_marks: f64,
    pub explanation: Option<String>,
    pub solution_text: Option<String>,
    pub solution_video_url: Option<String>,
    pub tags: Option<String>, // JSON array
    pub source_year: Option<i32>,
    pub source_paper: Option<String>,
    pub is_verified: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
pub struct CreateQuestionRequest {
    pub question_paper_id: Option<String>,
    pub subject_id: String,
    pub topic_id: Option<String>,
    pub exam_id: Option<String>,
    #[validate(length(min = 1))]
    pub question_text: String,
    pub question_type: QuestionType,
    pub difficulty: Difficulty,
    pub marks: f64,
    pub negative_marks: f64,
    pub explanation: Option<String>,
    pub solution_text: Option<String>,
    pub solution_video_url: Option<String>,
    pub tags: Option<Vec<String>>,
    pub source_year: Option<i32>,
    pub source_paper: Option<String>,
}

#[derive(Debug, Deserialize, Validate, Default)]
pub struct UpdateQuestionRequest {
    pub question_text: Option<String>,
    pub question_type: Option<QuestionType>,
    pub difficulty: Option<Difficulty>,
    pub marks: Option<f64>,
    pub negative_marks: Option<f64>,
    pub explanation: Option<String>,
    pub solution_text: Option<String>,
    pub solution_video_url: Option<String>,
    pub tags: Option<Vec<String>>,
    pub is_verified: Option<bool>,
}

#[derive(Debug, Serialize)]
pub struct QuestionWithOptions {
    #[serde(flatten)]
    pub question: Question,
    pub options: Vec<QuestionOption>,
    pub subject_name: String,
    pub topic_name: Option<String>,
    pub exam_name: Option<String>,
}

#[derive(Debug, Serialize)]
pub struct QuestionForQuiz {
    pub id: String,
    pub question_text: String,
    pub question_type: QuestionType,
    pub difficulty: Difficulty,
    pub marks: f64,
    pub negative_marks: f64,
    pub options: Vec<QuestionOptionForQuiz>,
    pub subject_id: String,
    pub topic_id: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct QuestionOptionForQuiz {
    pub id: String,
    pub option_text: String,
    pub sort_order: i32,
}

impl Question {
    pub fn new(
        subject_id: String,
        question_text: String,
        question_type: QuestionType,
    ) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            question_paper_id: None,
            subject_id,
            topic_id: None,
            exam_id: None,
            question_text,
            question_type,
            difficulty: Difficulty::Medium,
            marks: 1.0,
            negative_marks: 0.0,
            explanation: None,
            solution_text: None,
            solution_video_url: None,
            tags: None,
            source_year: None,
            source_paper: None,
            is_verified: false,
            created_at: now,
            updated_at: now,
        }
    }

    pub fn tags_vec(&self) -> Vec<String> {
        self.tags.as_ref()
            .and_then(|t| serde_json::from_str(t).ok())
            .unwrap_or_default()
    }

    pub fn set_tags(&mut self, tags: Vec<String>) {
        self.tags = Some(serde_json::to_string(&tags).unwrap_or_default());
    }
}