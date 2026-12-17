//! API Routes

use crate::api::middleware::{
    admin_middleware, api_rate_limit_middleware, auth_middleware,
    auth_rate_limit_middleware, optional_auth_middleware, cors_middleware, RateLimiterState,
};
use crate::db::DbPool;
use crate::services::achievement_service::AchievementService;
use crate::services::auth_service::AuthService;
use crate::services::progress_service::ProgressService;
use crate::services::question_service::QuestionService;
use crate::services::quiz_service::QuizService;
use crate::services::srs_service::SRSService;
use crate::services::streak_service::StreakService;
use axum::{
    extract::FromRef,
    middleware,
    routing::{delete, get, post, put},
    Router,
};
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

impl FromRef<AppState> for Arc<RateLimiterState> {
    fn from_ref(state: &AppState) -> Self {
        state.rate_limiter.clone()
    }
}

// Import handler functions
use crate::api::handlers::achievements::{check_achievements, get_achievements};
use crate::api::handlers::auth::{
    change_password, forgot_password, get_profile, login, register, reset_password, update_profile,
    verify_email,
};
use crate::api::handlers::bookmarks::{create_bookmark, delete_bookmark, list_bookmarks};
use crate::api::handlers::exams::{create_exam, delete_exam, get_exam, list_exams, update_exam};
use crate::api::handlers::notes::{create_note, delete_note, list_notes, update_note};
use crate::api::handlers::progress::{get_exam_progress, get_subject_progress};
use crate::api::handlers::question_papers::{
    create_paper, delete_paper, get_paper, list_papers, update_paper,
};
use crate::api::handlers::questions::{
    create_question, delete_question, get_question, get_random_questions, list_questions,
    update_question,
};
use crate::api::handlers::quiz::{
    complete_session, get_history, get_session, pause_session, resume_session, start_session,
    submit_answer,
};
use crate::api::handlers::srs::{get_due_questions, get_stats, reset_question, submit_review};
use crate::api::handlers::streaks::{get_leaderboard, get_streak};
use crate::api::handlers::subjects::{
    create_subject, delete_subject, get_subject, list_subjects, update_subject,
};
use crate::api::handlers::topics::{
    create_topic, delete_topic, get_topic, list_topics, update_topic,
};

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
    pub rate_limiter: Arc<RateLimiterState>,
}

/// Create the main router with proper middleware layering using nested routers
pub fn create_router(state: AppState) -> Router {
    // Public routes: read-only endpoints with optional auth + API rate limit
    let public_routes = Router::new()
        .route("/health", get(health_check))
        .route("/api/subjects", get(list_subjects))
        .route("/api/subjects/:id", get(get_subject))
        .route("/api/subjects/:subject_id/topics", get(list_topics))
        .route("/api/topics/:id", get(get_topic))
        .route("/api/exams", get(list_exams))
        .route("/api/exams/:id", get(get_exam))
        .route("/api/exams/:exam_id/papers", get(list_papers))
        .route("/api/papers/:id", get(get_paper))
        .route("/api/questions", get(list_questions))
        .route("/api/questions/random", get(get_random_questions))
        .route("/api/questions/:id", get(get_question))
        .route("/api/streaks/leaderboard", get(get_leaderboard))
        .layer(middleware::from_fn_with_state(
            state.rate_limiter.clone(),
            api_rate_limit_middleware,
        ))
        .layer(middleware::from_fn_with_state(
            state.auth_service.clone(),
            optional_auth_middleware,
        ));

    // Auth routes: login/register with strict rate limit (no auth required)
    let auth_routes = Router::new()
        .route("/api/auth/register", post(register))
        .route("/api/auth/login", post(login))
        .route("/api/auth/verify-email", post(verify_email))
        .route("/api/auth/forgot-password", post(forgot_password))
        .route("/api/auth/reset-password", post(reset_password))
        .layer(middleware::from_fn_with_state(
            state.rate_limiter.clone(),
            auth_rate_limit_middleware,
        ));

    // Protected routes: require authentication + API rate limit (user actions)
    let protected_routes = Router::new()
        // User profile
        .route("/api/auth/me", get(get_profile))
        .route("/api/auth/me", put(update_profile))
        .route("/api/auth/change-password", put(change_password))
        // Quiz (user actions)
        .route("/api/quiz/start", post(start_session))
        .route("/api/quiz/:id", get(get_session))
        .route("/api/quiz/:id/answer", post(submit_answer))
        .route("/api/quiz/:id/complete", post(complete_session))
        .route("/api/quiz/:id/pause", post(pause_session))
        .route("/api/quiz/:id/resume", post(resume_session))
        .route("/api/quiz/history", get(get_history))
        // Progress
        .route("/api/progress/subjects", get(get_subject_progress))
        .route("/api/progress/exams", get(get_exam_progress))
        // SRS
        .route("/api/srs/due", get(get_due_questions))
        .route("/api/srs/review", post(submit_review))
        .route("/api/srs/stats", get(get_stats))
        .route("/api/srs/:question_id/reset", delete(reset_question))
        // Achievements
        .route("/api/achievements", get(get_achievements))
        .route("/api/achievements/check", post(check_achievements))
        // Streaks
        .route("/api/streaks/me", get(get_streak))
        // Bookmarks
        .route("/api/bookmarks", get(list_bookmarks))
        .route("/api/bookmarks", post(create_bookmark))
        .route("/api/bookmarks/:question_id", delete(delete_bookmark))
        // Notes
        .route("/api/questions/:question_id/notes", get(list_notes))
        .route("/api/questions/:question_id/notes", post(create_note))
        .route("/api/questions/:question_id/notes", put(update_note))
        .route("/api/questions/:question_id/notes", delete(delete_note))
        .layer(middleware::from_fn_with_state(
            state.rate_limiter.clone(),
            api_rate_limit_middleware,
        ))
        .layer(middleware::from_fn_with_state(
            state.auth_service.clone(),
            auth_middleware,
        ));

    // Admin routes: require admin role + authentication + API rate limit
    let admin_routes = Router::new()
        // Subject admin
        .route("/api/subjects", post(create_subject))
        .route("/api/subjects/:id", put(update_subject))
        .route("/api/subjects/:id", delete(delete_subject))
        // Topic admin
        .route("/api/subjects/:subject_id/topics", post(create_topic))
        .route("/api/topics/:id", put(update_topic))
        .route("/api/topics/:id", delete(delete_topic))
        // Exam admin
        .route("/api/exams", post(create_exam))
        .route("/api/exams/:id", put(update_exam))
        .route("/api/exams/:id", delete(delete_exam))
        // Question Paper admin
        .route("/api/exams/:exam_id/papers", post(create_paper))
        .route("/api/papers/:id", put(update_paper))
        .route("/api/papers/:id", delete(delete_paper))
        // Question admin
        .route("/api/questions", post(create_question))
        .route("/api/questions/:id", put(update_question))
        .route("/api/questions/:id", delete(delete_question))
        .layer(middleware::from_fn_with_state(
            state.rate_limiter.clone(),
            api_rate_limit_middleware,
        ))
        .layer(middleware::from_fn_with_state(
            state.auth_service.clone(),
            auth_middleware,
        ))
        .layer(middleware::from_fn_with_state(
            state.auth_service.clone(),
            admin_middleware,
        ));

    // Merge all routers with shared state
    Router::new()
        .merge(public_routes)
        .merge(auth_routes)
        .merge(protected_routes)
        .merge(admin_routes)
        .with_state(state)
        .layer(middleware::from_fn(cors_middleware))
}

/// Health check endpoint
async fn health_check() -> &'static str {
    "OK"
}
