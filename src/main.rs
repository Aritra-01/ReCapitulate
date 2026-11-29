//! PYQ Master - Previous Year Questions Master
//! Exam Preparation Platform

use std::sync::Arc;
use tokio::signal;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

mod api;
mod db;
mod models;
mod services;

use api::{create_router, AppState};
use api::middleware::RateLimiterState;
use db::{create_pool, run_migrations, seed_data};
use services::{
    AchievementService, AuthService, ProgressService, QuestionService, QuizService, SRSService,
    StreakService,
};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    tracing_subscriber::registry()
        .with(tracing_subscriber::EnvFilter::new(
            std::env::var("RUST_LOG").unwrap_or_else(|_| "info,sqlx=warn".into()),
        ))
        .with(tracing_subscriber::fmt::layer())
        .init();

    dotenvy::dotenv().ok();

    let database_url =
        std::env::var("DATABASE_URL").unwrap_or_else(|_| "sqlite://pyq_master.db".to_string());
    let jwt_secret = std::env::var("JWT_SECRET")
        .unwrap_or_else(|_| "your-super-secret-jwt-key-change-in-production".to_string());
    let jwt_expiry_hours: i64 = std::env::var("JWT_EXPIRY_HOURS")
        .unwrap_or_else(|_| "24".to_string())
        .parse()
        .unwrap_or(24);
    let port: u16 = std::env::var("PORT")
        .unwrap_or_else(|_| "3000".to_string())
        .parse()
        .unwrap_or(3000);
    let max_connections: u32 = std::env::var("DB_MAX_CONNECTIONS")
        .unwrap_or_else(|_| "10".to_string())
        .parse()
        .unwrap_or(10);

    tracing::info!("Starting PYQ Master server...");

    let pool = create_pool(&database_url, max_connections).await?;
    run_migrations(&pool).await?;
    seed_data(&pool).await?;

    let auth_service = Arc::new(AuthService::new(pool.clone(), jwt_secret, jwt_expiry_hours));
    let question_service = Arc::new(QuestionService::new(pool.clone()));
    let progress_service = Arc::new(ProgressService::new(pool.clone()));
    let srs_service = Arc::new(SRSService::new(pool.clone()));
    let streak_service = Arc::new(StreakService::new(pool.clone()));
    let achievement_service = Arc::new(AchievementService::new(pool.clone()));
    let quiz_service = Arc::new(QuizService::new(
        pool.clone(),
        progress_service.clone(),
        srs_service.clone(),
        streak_service.clone(),
        achievement_service.clone(),
    ));

    let rate_limiter = Arc::new(RateLimiterState::new());

    let state = AppState {
        pool: Arc::new(pool.clone()),
        auth_service,
        question_service,
        quiz_service,
        progress_service,
        srs_service,
        achievement_service,
        streak_service,
        rate_limiter,
    };

    let app = create_router(state);

    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port)).await?;
    tracing::info!("Server running on http://0.0.0.0:{}", port);

    axum::serve(listener, app)
        .with_graceful_shutdown(shutdown_signal())
        .await?;

    Ok(())
}

async fn shutdown_signal() {
    let ctrl_c = async {
        signal::ctrl_c()
            .await
            .expect("Failed to install Ctrl+C handler");
    };

    #[cfg(unix)]
    let terminate = async {
        signal::unix::signal(signal::unix::SignalKind::terminate())
            .expect("Failed to install signal handler")
            .recv()
            .await;
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        _ = ctrl_c => {
            tracing::info!("Received Ctrl+C, shutting down...");
        },
        _ = terminate => {
            tracing::info!("Received terminate signal, shutting down...");
        },
    }
}
