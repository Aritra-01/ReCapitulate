//! Progress Handlers

use crate::models::user::Claims;
use crate::services::progress_service::ProgressService;
use axum::{
    extract::{Extension, Json, State},
    http::StatusCode,
    response::IntoResponse,
};
use std::sync::Arc;

/// Get subject progress
pub async fn get_subject_progress(
    State(service): State<Arc<ProgressService>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    match service.get_subject_progress(&claims.sub).await {
        Ok(progress) => (StatusCode::OK, Json(progress)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Get exam progress
pub async fn get_exam_progress(
    State(service): State<Arc<ProgressService>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    match service.get_exam_progress(&claims.sub).await {
        Ok(progress) => (StatusCode::OK, Json(progress)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
