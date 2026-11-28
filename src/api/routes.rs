//! API Routes

use axum::{
    routing::{get, post, put, delete},
    Router,
    extract::FromRef,
};
use crate::services::auth_service::AuthService;
use crate::services::question_service::QuestionService;
use crate::services::quiz_service::QuizService;
use crate::services::progress_service::ProgressService;
use crate::services::srs_service::SRSService;
use crate::services::achievement_service::AchievementService;
use crate::services::streak_service::StreakService;
use crate::db::DbPool;
use std::sync::Arc;

// Implement FromRef for each service so they can be extracted from AppState
impl FromRef<AppState> for Arc<AuthService> {
    fn from_ref(state: &AppState) -> Self {
        state.auth_service.clone()
    }
}

impl FromRef<AppState> for Arc<QuestionService> {
    fn from_ref(state: &AppState) -> Self {
        state.question_service.clone()
    }
}

impl FromRef<AppState> for Arc<QuizService> {
    fn from_ref(state: &AppState) -> Self {
        state.quiz_service.clone()
    }
}

impl FromRef<AppState> for Arc<ProgressService> {
    fn from_ref(state: &AppState) -> Self {
        state.progress_service.clone()
    }
}

impl FromRef<AppState> for Arc<SRSService> {
    fn from_ref(state: &AppState) -> Self {
        state.srs_service.clone()
    }
}

impl FromRef<AppState> for Arc<AchievementService> {
    fn from_ref(state: &AppState) -> Self {
        state.achievement_service.clone()
    }
}

impl FromRef<AppState> for Arc<StreakService> {
    fn from_ref(state: &AppState) -> Self {
        state.streak_service.clone()
    }
}

impl FromRef<AppState> for Arc<DbPool> {
    fn from_ref(state: &AppState) -> Self {
        state.pool.clone()
    }
}

// Import handler functions
use crate::api::handlers::auth::{register, login, verify_email, forgot_password, reset_password, get_profile, update_profile, change_password};
use crate::api::handlers::subjects::{list_subjects, get_subject, create_subject, update_subject, delete_subject};
use crate::api::handlers::topics::{list_topics, get_topic, create_topic, update_topic, delete_topic};
use crate::api::handlers::exams::{list_exams, get_exam, create_exam, update_exam, delete_exam};
use crate::api::handlers::question_papers::{list_papers, get_paper, create_paper, update_paper, delete_paper};
use crate::api::handlers::questions::{list_questions, get_random_questions, get_question, create_question, update_question, delete_question};
use crate::api::handlers::quiz::{start_session, get_session, submit_answer, complete_session, pause_session, resume_session, get_history};
use crate::api::handlers::progress::{get_subject_progress, get_exam_progress};
use crate::api::handlers::srs::{get_due_questions, submit_review, get_stats, reset_question};
use crate::api::handlers::achievements::{get_achievements, check_achievements};
use crate::api::handlers::streaks::{get_streak, get_leaderboard};
use crate::api::handlers::bookmarks::{list_bookmarks, create_bookmark, delete_bookmark};
use crate::api::handlers::notes::{list_notes, create_note, update_note, delete_note};

#[derive(Clone)]
pub struct AppState {
    pub pool: Arc<DbPool>,
    pub auth_service: Arc<AuthService>,
    pub question_service: Arc<QuestionService>,
    pub quiz_service: Arc<QuizService>,
    pub progress_service: Arc<ProgressService>,
    pub srs_service: Arc<SRSService>,
    pub achievement_service: Arc<AchievementService>,
    pub streak_service: Arc<StreakService>,
}

/// Create the main router
pub fn create_router(state: AppState) -> Router {
    Router::new()
        // Health check
        .route("/health", get(health_check))

        // Auth routes
        .route("/api/auth/register", post(register))
        .route("/api/auth/login", post(login))
        .route("/api/auth/verify-email", post(verify_email))
        .route("/api/auth/forgot-password", post(forgot_password))
        .route("/api/auth/reset-password", post(reset_password))
        .route("/api/auth/me", get(get_profile))
        .route("/api/auth/me", put(update_profile))
        .route("/api/auth/change-password", put(change_password))

        // Subject routes
        .route("/api/subjects", get(list_subjects))
        .route("/api/subjects/:id", get(get_subject))
        .route("/api/subjects", post(create_subject))
        .route("/api/subjects/:id", put(update_subject))
        .route("/api/subjects/:id", delete(delete_subject))

        // Topic routes
        .route("/api/subjects/:subject_id/topics", get(list_topics))
        .route("/api/topics/:id", get(get_topic))
        .route("/api/subjects/:subject_id/topics", post(create_topic))
        .route("/api/topics/:id", put(update_topic))
        .route("/api/topics/:id", delete(delete_topic))

        // Exam routes
        .route("/api/exams", get(list_exams))
        .route("/api/exams/:id", get(get_exam))
        .route("/api/exams", post(create_exam))
        .route("/api/exams/:id", put(update_exam))
        .route("/api/exams/:id", delete(delete_exam))

        // Question Paper routes
        .route("/api/exams/:exam_id/papers", get(list_papers))
        .route("/api/papers/:id", get(get_paper))
        .route("/api/exams/:exam_id/papers", post(create_paper))
        .route("/api/papers/:id", put(update_paper))
        .route("/api/papers/:id", delete(delete_paper))

        // Question routes
        .route("/api/questions", get(list_questions))
        .route("/api/questions/random", get(get_random_questions))
        .route("/api/questions/:id", get(get_question))
        .route("/api/questions", post(create_question))
        .route("/api/questions/:id", put(update_question))
        .route("/api/questions/:id", delete(delete_question))

        // Quiz Session routes
        .route("/api/quiz/start", post(start_session))
        .route("/api/quiz/:id", get(get_session))
        .route("/api/quiz/:id/answer", post(submit_answer))
        .route("/api/quiz/:id/complete", post(complete_session))
        .route("/api/quiz/:id/pause", post(pause_session))
        .route("/api/quiz/:id/resume", post(resume_session))
        .route("/api/quiz/history", get(get_history))

        // Progress routes
        .route("/api/progress/subjects", get(get_subject_progress))
        .route("/api/progress/exams", get(get_exam_progress))

        // SRS routes
        .route("/api/srs/due", get(get_due_questions))
        .route("/api/srs/review", post(submit_review))
        .route("/api/srs/stats", get(get_stats))
        .route("/api/srs/:question_id/reset", delete(reset_question))

        // Achievement routes
        .route("/api/achievements", get(get_achievements))
        .route("/api/achievements/check", post(check_achievements))

        // Streak routes
        .route("/api/streaks/me", get(get_streak))
        .route("/api/streaks/leaderboard", get(get_leaderboard))

        // Bookmark routes
        .route("/api/bookmarks", get(list_bookmarks))
        .route("/api/bookmarks", post(create_bookmark))
        .route("/api/bookmarks/:question_id", delete(delete_bookmark))

        // Note routes
        .route("/api/questions/:question_id/notes", get(list_notes))
        .route("/api/questions/:question_id/notes", post(create_note))
        .route("/api/questions/:question_id/notes", put(update_note))
        .route("/api/questions/:question_id/notes", delete(delete_note))

        .with_state(state)
}

/// Health check endpoint
async fn health_check() -> &'static str {
    "OK"
}