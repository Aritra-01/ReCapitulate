//! Achievement Handlers

use crate::models::user::Claims;
use crate::services::achievement_service::AchievementService;
use axum::{
    extract::{Extension, Json, State},
    http::StatusCode,
    response::IntoResponse,
};
use std::sync::Arc;

/// Get all achievements with user's progress
pub async fn get_achievements(
    State(service): State<Arc<AchievementService>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    match service.get_user_achievements(&claims.sub).await {
        Ok(achievements) => (StatusCode::OK, Json(achievements)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Check and award new achievements
pub async fn check_achievements(
    State(service): State<Arc<AchievementService>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    match service.check_and_award(&claims.sub).await {
        Ok(awarded) => (StatusCode::OK, Json(awarded)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
