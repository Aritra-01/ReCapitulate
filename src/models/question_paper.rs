//! Question Paper models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct QuestionPaper {
    pub id: String,
    pub exam_id: String,
    pub year: i32,
    pub session: Option<String>,
    pub paper_code: Option<String>,
    pub title: Option<String>,
    pub description: Option<String>,
    pub total_questions: i32,
    pub total_marks: Option<i32>,
    pub duration_minutes: Option<i32>,
    pub pdf_url: Option<String>,
    pub solution_url: Option<String>,
    pub is_published: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
#[allow(dead_code)]
pub struct CreateQuestionPaperRequest {
    pub exam_id: String,
    #[validate(range(min = 1990, max = 2100))]
    pub year: i32,
    pub session: Option<String>,
    pub paper_code: Option<String>,
    pub title: Option<String>,
    pub description: Option<String>,
    pub total_questions: i32,
    pub total_marks: Option<i32>,
    pub duration_minutes: Option<i32>,
    pub pdf_url: Option<String>,
    pub solution_url: Option<String>,
}

#[derive(Debug, Deserialize, Validate, Default)]
pub struct UpdateQuestionPaperRequest {
    pub year: Option<i32>,
    pub session: Option<String>,
    pub paper_code: Option<String>,
    pub title: Option<String>,
    pub description: Option<String>,
    pub total_questions: Option<i32>,
    pub total_marks: Option<i32>,
    pub duration_minutes: Option<i32>,
    pub pdf_url: Option<String>,
    pub solution_url: Option<String>,
    pub is_published: Option<bool>,
}

#[derive(Debug, Serialize, Deserialize, FromRow)]
pub struct QuestionPaperWithDetails {
    pub id: String,
    pub exam_id: String,
    pub year: i32,
    pub session: Option<String>,
    pub paper_code: Option<String>,
    pub title: Option<String>,
    pub description: Option<String>,
    pub total_questions: i32,
    pub total_marks: Option<i32>,
    pub duration_minutes: Option<i32>,
    pub pdf_url: Option<String>,
    pub solution_url: Option<String>,
    pub is_published: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
    pub exam_name: String,
    pub subject_breakdown: String, // JSON string from database
}

impl QuestionPaperWithDetails {
    #[allow(dead_code)]
    pub fn subject_breakdown_parsed(&self) -> Vec<SubjectQuestionCount> {
        serde_json::from_str(&self.subject_breakdown).unwrap_or_default()
    }
}

#[derive(Debug, Serialize, Deserialize)]
#[allow(dead_code)]
pub struct SubjectQuestionCount {
    pub subject_id: String,
    pub subject_name: String,
    pub question_count: i64,
}

impl QuestionPaper {
    pub fn new(exam_id: String, year: i32, total_questions: i32) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            exam_id,
            year,
            session: None,
            paper_code: None,
            title: None,
            description: None,
            total_questions,
            total_marks: None,
            duration_minutes: None,
            pdf_url: None,
            solution_url: None,
            is_published: false,
            created_at: now,
            updated_at: now,
        }
    }
}
