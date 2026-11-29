//! Question Service

use crate::db::repositories::question_repo::{
    count_questions, create_question, delete_question, find_by_id, find_questions,
    find_with_options, get_random_questions, update_question,
};
use crate::db::DbPool;
use crate::models::question::{
    CreateQuestionRequest, Difficulty, Question, QuestionForQuiz, QuestionType,
    QuestionWithOptions, UpdateQuestionRequest,
};
use crate::models::question_option::{CreateQuestionOptionRequest, QuestionOption};
use anyhow::Result;
use chrono::Utc;
use ulid::Ulid;

pub struct QuestionService {
    pool: DbPool,
}

impl QuestionService {
    pub fn new(pool: DbPool) -> Self {
        Self { pool }
    }

    /// Create a new question with options
    pub async fn create_question(
        &self,
        req: CreateQuestionRequest,
        options: Vec<CreateQuestionOptionRequest>,
    ) -> Result<QuestionWithOptions> {
        let question = create_question(&self.pool, req).await?;

        // Create options
        for opt_req in options {
            let option = QuestionOption::new(
                question.id.clone(),
                opt_req.option_text,
                opt_req.is_correct,
                opt_req.sort_order,
            );
            sqlx::query(
                "INSERT INTO question_options (id, question_id, option_text, is_correct, sort_order, explanation, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)"
            )
            .bind(&option.id)
            .bind(&option.question_id)
            .bind(&option.option_text)
            .bind(option.is_correct)
            .bind(option.sort_order)
            .bind(&option.explanation)
            .bind(option.created_at)
            .bind(option.updated_at)
            .execute(&self.pool)
            .await?;
        }

        self.get_question_with_details(&question.id)
            .await?
            .ok_or_else(|| anyhow::anyhow!("Failed to retrieve created question"))
    }

    /// Get question with full details
    pub async fn get_question_with_details(&self, id: &str) -> Result<Option<QuestionWithOptions>> {
        find_with_options(&self.pool, id).await
    }

    /// Get questions with filters
    pub async fn get_questions(
        &self,
        subject_id: Option<&str>,
        topic_id: Option<&str>,
        exam_id: Option<&str>,
        difficulty: Option<Difficulty>,
        question_type: Option<QuestionType>,
        is_verified: Option<bool>,
        limit: i64,
        offset: i64,
    ) -> Result<Vec<Question>> {
        find_questions(
            &self.pool,
            subject_id,
            topic_id,
            exam_id,
            difficulty,
            question_type,
            is_verified,
            limit,
            offset,
        )
        .await
    }

    /// Get random questions for quiz
    pub async fn get_quiz_questions(
        &self,
        subject_id: Option<&str>,
        topic_id: Option<&str>,
        exam_id: Option<&str>,
        difficulty: Option<Difficulty>,
        count: i32,
    ) -> Result<Vec<QuestionForQuiz>> {
        get_random_questions(&self.pool, subject_id, topic_id, exam_id, difficulty, count).await
    }

    /// Update question
    pub async fn update_question(
        &self,
        id: &str,
        req: UpdateQuestionRequest,
    ) -> Result<Option<Question>> {
        update_question(&self.pool, id, req).await
    }

    /// Delete question
    pub async fn delete_question(&self, id: &str) -> Result<bool> {
        delete_question(&self.pool, id).await
    }

    /// Count questions
    pub async fn count_questions(
        &self,
        subject_id: Option<&str>,
        topic_id: Option<&str>,
        exam_id: Option<&str>,
    ) -> Result<i64> {
        count_questions(&self.pool, subject_id, topic_id, exam_id).await
    }
}
