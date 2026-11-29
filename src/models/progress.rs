//! User Progress models

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use ulid::Ulid;

#[derive(Debug, Clone, Serialize, Deserialize, FromRow)]
pub struct UserProgress {
    pub id: String,
    pub user_id: String,
    pub subject_id: Option<String>,
    pub topic_id: Option<String>,
    pub exam_id: Option<String>,
    pub total_questions: i32,
    pub attempted_questions: i32,
    pub correct_questions: i32,
    pub mastery_level: f64, // 0.0 to 1.0
    pub average_time_seconds: Option<f64>,
    pub last_practiced: Option<DateTime<Utc>>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Serialize)]
pub struct SubjectProgress {
    pub subject_id: String,
    pub subject_name: String,
    pub subject_slug: String,
    pub total_questions: i64,
    pub attempted: i64,
    pub correct: i64,
    pub mastery: f64,
    pub topics: Vec<TopicProgress>,
}

#[derive(Debug, Serialize)]
pub struct TopicProgress {
    pub topic_id: String,
    pub topic_name: String,
    pub topic_slug: String,
    pub total_questions: i64,
    pub attempted: i64,
    pub correct: i64,
    pub mastery: f64,
}

#[derive(Debug, Serialize)]
pub struct ExamProgress {
    pub exam_id: String,
    pub exam_name: String,
    pub exam_slug: String,
    pub total_questions: i64,
    pub attempted: i64,
    pub correct: i64,
    pub mastery: f64,
    pub mock_tests_taken: i64,
    pub average_score: f64,
    pub best_score: f64,
    pub subjects: Vec<SubjectProgress>,
}

impl UserProgress {
    pub fn new(user_id: String) -> Self {
        let now = Utc::now();
        let id = Ulid::new().to_string();
        Self {
            id,
            user_id,
            subject_id: None,
            topic_id: None,
            exam_id: None,
            total_questions: 0,
            attempted_questions: 0,
            correct_questions: 0,
            mastery_level: 0.0,
            average_time_seconds: None,
            last_practiced: None,
            created_at: now,
            updated_at: now,
        }
    }

    #[allow(dead_code)]
    pub fn update_on_attempt(&mut self, is_correct: bool, time_seconds: i32) {
        self.attempted_questions += 1;
        if is_correct {
            self.correct_questions += 1;
        }

        // Update mastery level (simple ratio for now)
        if self.attempted_questions > 0 {
            self.mastery_level = self.correct_questions as f64 / self.attempted_questions as f64;
        }

        // Update average time
        let total_time =
            self.average_time_seconds.unwrap_or(0.0) * (self.attempted_questions - 1) as f64;
        self.average_time_seconds =
            Some((total_time + time_seconds as f64) / self.attempted_questions as f64);

        self.last_practiced = Some(Utc::now());
        self.updated_at = Utc::now();
    }
}
