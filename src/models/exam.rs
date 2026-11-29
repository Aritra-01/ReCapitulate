//! Exam models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "lowercase")]
pub enum ExamType {
    Entrance,
    Competitive,
    Academic,
    Certification,
}

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct Exam {
    pub id: String,
    pub name: String,
    pub slug: String,
    pub full_name: Option<String>,
    pub description: Option<String>,
    pub exam_type: ExamType,
    pub duration_minutes: Option<i32>,
    pub total_marks: Option<i32>,
    pub negative_marking: bool,
    pub negative_marking_ratio: Option<f64>,
    pub is_active: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
pub struct CreateExamRequest {
    #[validate(length(min = 1, max = 100))]
    pub name: String,
    #[validate(length(min = 1, max = 100))]
    pub slug: String,
    pub full_name: Option<String>,
    pub description: Option<String>,
    pub exam_type: ExamType,
    pub duration_minutes: Option<i32>,
    pub total_marks: Option<i32>,
    pub negative_marking: Option<bool>,
    pub negative_marking_ratio: Option<f64>,
}

#[derive(Debug, Deserialize, Validate, Default)]
pub struct UpdateExamRequest {
    #[validate(length(min = 1, max = 100))]
    pub name: Option<String>,
    pub full_name: Option<String>,
    pub description: Option<String>,
    pub exam_type: Option<ExamType>,
    pub duration_minutes: Option<i32>,
    pub total_marks: Option<i32>,
    pub negative_marking: Option<bool>,
    pub negative_marking_ratio: Option<f64>,
    pub is_active: Option<bool>,
}

#[derive(Debug, Serialize, Deserialize, FromRow)]
pub struct ExamWithStats {
    pub id: String,
    pub name: String,
    pub slug: String,
    pub full_name: Option<String>,
    pub description: Option<String>,
    pub exam_type: ExamType,
    pub duration_minutes: Option<i32>,
    pub total_marks: Option<i32>,
    pub negative_marking: bool,
    pub negative_marking_ratio: Option<f64>,
    pub is_active: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
    pub paper_count: i64,
    pub question_count: i64,
}

impl Exam {
    pub fn new(name: String, slug: String, exam_type: ExamType) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            name,
            slug,
            full_name: None,
            description: None,
            exam_type,
            duration_minutes: None,
            total_marks: None,
            negative_marking: false,
            negative_marking_ratio: None,
            is_active: true,
            created_at: now,
            updated_at: now,
        }
    }
}
