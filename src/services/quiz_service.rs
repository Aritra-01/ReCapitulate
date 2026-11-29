//! Quiz Service

use crate::db::DbPool;
use crate::models::attempt::{
    AttemptResult, AttemptType, CreateAttemptRequest, UserQuestionAttempt,
};
use crate::models::progress::UserProgress;
use crate::models::question::{Question, QuestionForQuiz, QuestionType};
use crate::models::question_option::QuestionOption;
use crate::models::quiz_session::{
    CreateQuizSessionRequest, QuestionResult, QuizSession, QuizSessionResult, SessionStatus,
    SessionType, UpdateQuizSessionRequest,
};
use crate::services::achievement_service::AchievementService;
use crate::services::progress_service::ProgressService;
use crate::services::srs_service::SRSService;
use crate::services::streak_service::StreakService;
use anyhow::Result;
use chrono::{Duration, NaiveDate, Utc};
use sqlx::Row;
use std::sync::Arc;
use ulid::Ulid;

#[derive(sqlx::FromRow)]
struct UserQuestionAttemptWithQuestion {
    #[sqlx(flatten)]
    attempt: UserQuestionAttempt,
    question_text: String,
    explanation: Option<String>,
    marks: f64,
    negative_marks: f64,
}

pub struct QuizService {
    pool: DbPool,
    progress_service: Arc<ProgressService>,
    srs_service: Arc<SRSService>,
    streak_service: Arc<StreakService>,
    achievement_service: Arc<AchievementService>,
}

impl QuizService {
    pub fn new(
        pool: DbPool,
        progress_service: Arc<ProgressService>,
        srs_service: Arc<SRSService>,
        streak_service: Arc<StreakService>,
        achievement_service: Arc<AchievementService>,
    ) -> Self {
        Self {
            pool,
            progress_service,
            srs_service,
            streak_service,
            achievement_service,
        }
    }

    /// Start a new quiz session
    pub async fn start_session(
        &self,
        user_id: &str,
        req: CreateQuizSessionRequest,
    ) -> Result<QuizSession> {
        let session = QuizSession::new(
            user_id.to_string(),
            req.session_type,
            req.question_ids.clone(),
        );

        sqlx::query(
            r#"INSERT INTO quiz_sessions (id, user_id, exam_id, question_paper_id, session_type, title, status, total_questions, total_marks, time_limit_seconds, started_at, created_at, updated_at)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)"#
        )
        .bind(&session.id)
        .bind(&session.user_id)
        .bind(&req.exam_id)
        .bind(&req.question_paper_id)
        .bind(req.session_type as i32)
        .bind(&req.title)
        .bind(SessionStatus::InProgress as i32)
        .bind(session.total_questions)
        .bind(session.total_marks)
        .bind(req.time_limit_seconds)
        .bind(session.started_at)
        .bind(session.created_at)
        .bind(session.updated_at)
        .execute(&self.pool)
        .await?;

        // Record streak activity
        self.streak_service.record_activity(user_id).await?;

        Ok(session)
    }

    /// Get session by ID
    pub async fn get_session(&self, id: &str) -> Result<Option<QuizSession>> {
        let session = sqlx::query_as::<_, QuizSession>("SELECT * FROM quiz_sessions WHERE id = $1")
            .bind(id)
            .fetch_optional(&self.pool)
            .await?;
        Ok(session)
    }

    /// Submit an answer for a question in a session
    pub async fn submit_answer(
        &self,
        user_id: &str,
        session_id: &str,
        question_id: &str,
        selected_options: Option<Vec<String>>,
        given_answer: Option<String>,
        time_spent: i32,
    ) -> Result<AttemptResult> {
        // Get question with options
        let question = sqlx::query_as::<_, Question>("SELECT * FROM questions WHERE id = $1")
            .bind(question_id)
            .fetch_optional(&self.pool)
            .await?;

        let question = question.ok_or_else(|| anyhow::anyhow!("Question not found"))?;

        // Get correct options
        let options = sqlx::query_as::<_, QuestionOption>(
            "SELECT * FROM question_options WHERE question_id = $1 AND is_correct = TRUE ORDER BY sort_order"
        )
        .bind(question_id)
        .fetch_all(&self.pool)
        .await?;

        let correct_option_ids: Vec<String> = options.iter().map(|o| o.id.clone()).collect();

        // Check correctness
        let is_correct = match question.question_type {
            QuestionType::Mcq | QuestionType::Msq => {
                if let Some(selected) = &selected_options {
                    let mut selected_sorted = selected.clone();
                    let mut correct_sorted = correct_option_ids.clone();
                    selected_sorted.sort();
                    correct_sorted.sort();
                    selected_sorted == correct_sorted
                } else {
                    false
                }
            }
            QuestionType::Numerical => {
                // For numerical, check if answer is within tolerance (simplified)
                if let Some(answer) = &given_answer {
                    // Would need expected answer stored - simplified for now
                    !answer.trim().is_empty()
                } else {
                    false
                }
            }
            QuestionType::Subjective => {
                // Subjective questions need manual grading
                false
            }
            QuestionType::AssertionReason => {
                // Both assertion and reason need to be correct
                if let Some(selected) = &selected_options {
                    selected.len() == 2 && selected.iter().all(|s| correct_option_ids.contains(s))
                } else {
                    false
                }
            }
        };

        // Calculate marks
        let marks_obtained = if is_correct {
            question.marks
        } else if selected_options.is_some() || given_answer.is_some() {
            -question.negative_marks
        } else {
            0.0
        };

        // Record attempt
        let mut attempt = UserQuestionAttempt::new(
            user_id.to_string(),
            question_id.to_string(),
            AttemptType::Quiz,
        );
        attempt.session_id = Some(session_id.to_string());
        if let Some(opts) = selected_options {
            attempt.set_selected_options(opts);
        }
        attempt.given_answer = given_answer;
        attempt.is_correct = Some(is_correct);
        attempt.time_spent_seconds = time_spent;
        attempt.marks_obtained = Some(marks_obtained);

        sqlx::query(
            r#"INSERT INTO user_question_attempts (id, user_id, question_id, attempt_type, session_id, selected_options, given_answer, is_correct, time_spent_seconds, marks_obtained, created_at)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)"#
        )
        .bind(&attempt.id)
        .bind(&attempt.user_id)
        .bind(&attempt.question_id)
        .bind(attempt.attempt_type as i32)
        .bind(&attempt.session_id)
        .bind(&attempt.selected_options)
        .bind(&attempt.given_answer)
        .bind(attempt.is_correct)
        .bind(attempt.time_spent_seconds)
        .bind(attempt.marks_obtained)
        .bind(attempt.created_at)
        .execute(&self.pool)
        .await?;

        // Update session stats
        self.update_session_stats(session_id, is_correct, marks_obtained, time_spent)
            .await?;

        // Update progress
        self.progress_service
            .update_on_question_attempt(user_id, &question, is_correct, time_spent)
            .await?;

        // Update SRS
        self.srs_service
            .record_review(user_id, question_id, if is_correct { 5 } else { 2 })
            .await?;

        // Check achievements
        self.achievement_service.check_and_award(user_id).await?;

        Ok(AttemptResult {
            is_correct,
            correct_options: correct_option_ids,
            explanation: question.explanation,
            marks_obtained,
            time_spent_seconds: time_spent,
        })
    }

    /// Update session statistics
    async fn update_session_stats(
        &self,
        session_id: &str,
        is_correct: bool,
        marks: f64,
        time_spent: i32,
    ) -> Result<()> {
        let mut session = self
            .get_session(session_id)
            .await?
            .ok_or_else(|| anyhow::anyhow!("Session not found"))?;

        session.attempted_questions += 1;
        if is_correct {
            session.correct_answers += 1;
        } else {
            session.wrong_answers += 1;
        }
        session.obtained_marks += marks;
        session.time_spent_seconds += time_spent;
        session.updated_at = Utc::now();

        sqlx::query(
            "UPDATE quiz_sessions SET attempted_questions = $1, correct_answers = $2, wrong_answers = $3, obtained_marks = $4, time_spent_seconds = $5, updated_at = $6 WHERE id = $7"
        )
        .bind(session.attempted_questions)
        .bind(session.correct_answers)
        .bind(session.wrong_answers)
        .bind(session.obtained_marks)
        .bind(session.time_spent_seconds)
        .bind(session.updated_at)
        .bind(session_id)
        .execute(&self.pool)
        .await?;

        Ok(())
    }

    /// Complete a quiz session
    pub async fn complete_session(&self, session_id: &str) -> Result<QuizSessionResult> {
        let mut session = self
            .get_session(session_id)
            .await?
            .ok_or_else(|| anyhow::anyhow!("Session not found"))?;

        session.complete();

        sqlx::query(
            "UPDATE quiz_sessions SET status = $1, completed_at = $2, percentage = $3, obtained_marks = $4, updated_at = $5 WHERE id = $6"
        )
        .bind(SessionStatus::Completed as i32)
        .bind(session.completed_at)
        .bind(session.percentage)
        .bind(session.obtained_marks)
        .bind(session.updated_at)
        .bind(session_id)
        .execute(&self.pool)
        .await?;

        // Get question results for detailed report
        let attempts = sqlx::query_as::<_, UserQuestionAttemptWithQuestion>(
            r#"SELECT uqa.*, q.question_text, q.explanation, q.marks, q.negative_marks
               FROM user_question_attempts uqa
               JOIN questions q ON q.id = uqa.question_id
               WHERE uqa.session_id = $1
               ORDER BY uqa.created_at"#,
        )
        .bind(session_id)
        .fetch_all(&self.pool)
        .await?;

        let mut question_results = Vec::new();
        for row in attempts {
            let attempt = row.attempt;
            let question_text = row.question_text;
            let explanation = row.explanation;
            let marks = row.marks;

            // Get correct options
            let correct_options = sqlx::query_scalar::<_, String>(
                "SELECT id FROM question_options WHERE question_id = $1 AND is_correct = TRUE ORDER BY sort_order"
            )
            .bind(&attempt.question_id)
            .fetch_all(&self.pool)
            .await?;

            question_results.push(QuestionResult {
                question_id: attempt.question_id,
                question_text,
                user_answer: attempt.given_answer.or_else(|| attempt.selected_options),
                correct_answer: correct_options.join(", "),
                is_correct: attempt.is_correct.unwrap_or(false),
                marks_obtained: attempt.marks_obtained.unwrap_or(0.0),
                time_spent_seconds: attempt.time_spent_seconds,
                explanation,
            });
        }

        Ok(QuizSessionResult {
            session,
            question_results,
        })
    }

    /// Pause a session
    pub async fn pause_session(&self, session_id: &str) -> Result<bool> {
        let result =
            sqlx::query("UPDATE quiz_sessions SET status = $1, updated_at = $2 WHERE id = $3")
                .bind(SessionStatus::Paused as i32)
                .bind(Utc::now())
                .bind(session_id)
                .execute(&self.pool)
                .await?;
        Ok(result.rows_affected() > 0)
    }

    /// Resume a session
    pub async fn resume_session(&self, session_id: &str) -> Result<bool> {
        let result =
            sqlx::query("UPDATE quiz_sessions SET status = $1, updated_at = $2 WHERE id = $3")
                .bind(SessionStatus::InProgress as i32)
                .bind(Utc::now())
                .bind(session_id)
                .execute(&self.pool)
                .await?;
        Ok(result.rows_affected() > 0)
    }

    /// Get user's quiz history
    pub async fn get_user_sessions(
        &self,
        user_id: &str,
        limit: i64,
        offset: i64,
    ) -> Result<Vec<QuizSession>> {
        let sessions = sqlx::query_as::<_, QuizSession>(
            "SELECT * FROM quiz_sessions WHERE user_id = $1 ORDER BY started_at DESC LIMIT $2 OFFSET $3"
        )
        .bind(user_id)
        .bind(limit)
        .bind(offset)
        .fetch_all(&self.pool)
        .await?;
        Ok(sessions)
    }
}
