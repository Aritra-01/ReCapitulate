//! SRS Handlers

use crate::models::srs::SRSReviewRequest;
use crate::models::user::Claims;
use crate::services::srs_service::SRSService;
use axum::{
    extract::{Extension, Json, Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
};
use serde::Deserialize;
use std::sync::Arc;

#[derive(Deserialize)]
pub struct DueQuestionsQuery {
    pub limit: Option<i32>,
}

/// Get due questions for review
pub async fn get_due_questions(
    State(service): State<Arc<SRSService>>,
    Extension(claims): Extension<Claims>,
    Query(params): Query<DueQuestionsQuery>,
) -> impl IntoResponse {
    let limit = params.limit.unwrap_or(20).min(50);

    match service.get_due_questions(&claims.sub, limit).await {
        Ok(questions) => (StatusCode::OK, Json(questions)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Submit a review
pub async fn submit_review(
    State(service): State<Arc<SRSService>>,
    Extension(claims): Extension<Claims>,
    Json(req): Json<SRSReviewRequest>,
) -> impl IntoResponse {
    // Validate quality (0-5)
    if req.quality < 0 || req.quality > 5 {
        return (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": "Quality must be between 0 and 5" })),
        )
            .into_response();
    }

    match service
        .record_review(&claims.sub, &req.question_id, req.quality)
        .await
    {
        Ok(response) => (StatusCode::OK, Json(response)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Get SRS stats
pub async fn get_stats(
    State(service): State<Arc<SRSService>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    match service.get_stats(&claims.sub).await {
        Ok(stats) => (StatusCode::OK, Json(stats)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Reset SRS for a question
pub async fn reset_question(
    State(service): State<Arc<SRSService>>,
    Extension(claims): Extension<Claims>,
    Path(question_id): Path<String>,
) -> impl IntoResponse {
    match service.reset_question(&claims.sub, &question_id).await {
        Ok(true) => (
            StatusCode::OK,
            Json(serde_json::json!({ "message": "SRS reset successfully" })),
        )
            .into_response(),
        Ok(false) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "SRS record not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
