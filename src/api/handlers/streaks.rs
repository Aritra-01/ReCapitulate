//! Streak Handlers

use axum::{
    extract::{State, Extension, Json, Query},
    http::StatusCode,
    response::IntoResponse,
};
use crate::services::streak_service::StreakService;
use crate::models::user::Claims;
use std::sync::Arc;
use serde::Deserialize;

#[derive(Deserialize)]
pub struct LeaderboardQuery {
    pub limit: Option<i64>,
}

/// Get current user's streak
pub async fn get_streak(
    State(service): State<Arc<StreakService>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    match service.get_streak_info(&claims.sub).await {
        Ok(streak) => (StatusCode::OK, Json(streak)).into_response(),
        Err(e) => (StatusCode::INTERNAL_SERVER_ERROR, Json(serde_json::json!({ "error": e.to_string() }))).into_response(),
    }
}

/// Get streak leaderboard
pub async fn get_leaderboard(
    State(service): State<Arc<StreakService>>,
    Query(params): Query<LeaderboardQuery>,
) -> impl IntoResponse {
    let limit = params.limit.unwrap_or(50).min(100);

    match service.get_leaderboard(limit).await {
        Ok(leaderboard) => (StatusCode::OK, Json(leaderboard)).into_response(),
        Err(e) => (StatusCode::INTERNAL_SERVER_ERROR, Json(serde_json::json!({ "error": e.to_string() }))).into_response(),
    }
}