//! Quiz Session models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;
use validator::Validate;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "snake_case")]
pub enum SessionType {
    Practice,
    MockTest,
    PyqPaper,
    TopicWise,
    Custom,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, sqlx::Type)]
#[sqlx(type_name = "TEXT", rename_all = "lowercase")]
pub enum SessionStatus {
    InProgress,
    Completed,
    Abandoned,
    Paused,
}

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct QuizSession {
    pub id: String,
    pub user_id: String,
    pub exam_id: Option<String>,
    pub question_paper_id: Option<String>,
    pub session_type: SessionType,
    pub title: Option<String>,
    pub status: SessionStatus,
    pub total_questions: i32,
    pub attempted_questions: i32,
    pub correct_answers: i32,
    pub wrong_answers: i32,
    pub skipped_questions: i32,
    pub total_marks: f64,
    pub obtained_marks: f64,
    pub percentage: Option<f64>,
    pub rank: Option<i32>,
    pub percentile: Option<f64>,
    pub time_limit_seconds: Option<i32>,
    pub time_spent_seconds: i32,
    pub started_at: DateTime<Utc>,
    pub completed_at: Option<DateTime<Utc>>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Deserialize, Validate)]
pub struct CreateQuizSessionRequest {
    pub exam_id: Option<String>,
    pub question_paper_id: Option<String>,
    pub session_type: SessionType,
    pub title: Option<String>,
    pub question_ids: Vec<String>,
    pub time_limit_seconds: Option<i32>,
}

#[derive(Debug, Deserialize, Validate, Default)]
#[allow(dead_code)]
pub struct UpdateQuizSessionRequest {
    pub status: Option<SessionStatus>,
    pub attempted_questions: Option<i32>,
    pub correct_answers: Option<i32>,
    pub wrong_answers: Option<i32>,
    pub skipped_questions: Option<i32>,
    pub obtained_marks: Option<f64>,
    pub time_spent_seconds: Option<i32>,
}

#[derive(Debug, Serialize)]
pub struct QuizSessionResult {
    #[serde(flatten)]
    pub session: QuizSession,
    pub question_results: Vec<QuestionResult>,
}

#[derive(Debug, Serialize)]
pub struct QuestionResult {
    pub question_id: String,
    pub question_text: String,
    pub user_answer: Option<String>,
    pub correct_answer: String,
    pub is_correct: bool,
    pub marks_obtained: f64,
    pub time_spent_seconds: i32,
    pub explanation: Option<String>,
}

impl QuizSession {
    pub fn new(user_id: String, session_type: SessionType, questions: Vec<String>) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        let total = questions.len() as i32;
        Self {
            id,
            user_id,
            exam_id: None,
            question_paper_id: None,
            session_type,
            title: None,
            status: SessionStatus::InProgress,
            total_questions: total,
            attempted_questions: 0,
            correct_answers: 0,
            wrong_answers: 0,
            skipped_questions: 0,
            total_marks: total as f64,
            obtained_marks: 0.0,
            percentage: None,
            rank: None,
            percentile: None,
            time_limit_seconds: None,
            time_spent_seconds: 0,
            started_at: now,
            completed_at: None,
            created_at: now,
            updated_at: now,
        }
    }

    pub fn calculate_percentage(&mut self) {
        if self.total_questions > 0 {
            self.percentage =
                Some((self.correct_answers as f64 / self.total_questions as f64) * 100.0);
        }
    }

    pub fn complete(&mut self) {
        self.status = SessionStatus::Completed;
        self.completed_at = Some(Utc::now());
        self.calculate_percentage();
        self.updated_at = Utc::now();
    }
}
