//! Quiz Handlers

use crate::models::quiz_session::{CreateQuizSessionRequest, SessionType};
use crate::models::user::Claims;
use crate::services::quiz_service::QuizService;
use axum::{
    extract::{Extension, Json, Path, State},
    http::StatusCode,
    response::IntoResponse,
};
use serde::{Deserialize, Serialize};
use std::sync::Arc;

#[derive(Deserialize)]
pub struct SubmitAnswerRequest {
    pub question_id: String,
    pub selected_options: Option<Vec<String>>,
    pub given_answer: Option<String>,
    pub time_spent_seconds: i32,
}

/// Start a new quiz session
pub async fn start_session(
    State(service): State<Arc<QuizService>>,
    Extension(claims): Extension<Claims>,
    Json(req): Json<CreateQuizSessionRequest>,
) -> impl IntoResponse {
    match service.start_session(&claims.sub, req).await {
        Ok(session) => (StatusCode::CREATED, Json(session)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Get quiz session
pub async fn get_session(
    State(service): State<Arc<QuizService>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    match service.get_session(&id).await {
        Ok(Some(session)) => (StatusCode::OK, Json(session)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Session not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Submit answer
pub async fn submit_answer(
    State(service): State<Arc<QuizService>>,
    Extension(claims): Extension<Claims>,
    Path(id): Path<String>,
    Json(req): Json<SubmitAnswerRequest>,
) -> impl IntoResponse {
    match service
        .submit_answer(
            &claims.sub,
            &id,
            &req.question_id,
            req.selected_options,
            req.given_answer,
            req.time_spent_seconds,
        )
        .await
    {
        Ok(result) => (StatusCode::OK, Json(result)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Complete session
pub async fn complete_session(
    State(service): State<Arc<QuizService>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    match service.complete_session(&id).await {
        Ok(result) => (StatusCode::OK, Json(result)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Pause session
pub async fn pause_session(
    State(service): State<Arc<QuizService>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    match service.pause_session(&id).await {
        Ok(true) => (
            StatusCode::OK,
            Json(serde_json::json!({ "message": "Session paused" })),
        )
            .into_response(),
        Ok(false) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Session not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Resume session
pub async fn resume_session(
    State(service): State<Arc<QuizService>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    match service.resume_session(&id).await {
        Ok(true) => (
            StatusCode::OK,
            Json(serde_json::json!({ "message": "Session resumed" })),
        )
            .into_response(),
        Ok(false) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Session not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Get user's quiz history
pub async fn get_history(
    State(service): State<Arc<QuizService>>,
    Extension(claims): Extension<Claims>,
    axum::extract::Query(params): axum::extract::Query<std::collections::HashMap<String, String>>,
) -> impl IntoResponse {
    let limit = params
        .get("limit")
        .and_then(|v| v.parse().ok())
        .unwrap_or(20)
        .min(100);
    let offset = params
        .get("offset")
        .and_then(|v| v.parse().ok())
        .unwrap_or(0);

    match service.get_user_sessions(&claims.sub, limit, offset).await {
        Ok(sessions) => (StatusCode::OK, Json(sessions)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
