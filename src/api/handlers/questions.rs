//! Question Handlers

use crate::models::question::{
    CreateQuestionRequest, Difficulty, QuestionType, UpdateQuestionRequest,
};
use crate::models::question_option::CreateQuestionOptionRequest;
use crate::models::user::Claims;
use crate::services::question_service::QuestionService;
use axum::{
    extract::{Extension, Json, Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
};
use serde::Deserialize;
use std::sync::Arc;

#[derive(Deserialize)]
pub struct QuestionQuery {
    pub subject_id: Option<String>,
    pub topic_id: Option<String>,
    pub exam_id: Option<String>,
    pub difficulty: Option<Difficulty>,
    pub question_type: Option<QuestionType>,
    pub limit: Option<i64>,
    pub offset: Option<i64>,
}

#[derive(Deserialize)]
pub struct RandomQuestionsQuery {
    pub subject_id: Option<String>,
    pub topic_id: Option<String>,
    pub exam_id: Option<String>,
    pub difficulty: Option<Difficulty>,
    pub count: Option<i32>,
}

/// List questions with filters
pub async fn list_questions(
    State(service): State<Arc<QuestionService>>,
    Extension(_claims): Extension<Claims>,
    Query(params): Query<QuestionQuery>,
) -> impl IntoResponse {
    let limit = params.limit.unwrap_or(20).min(100);
    let offset = params.offset.unwrap_or(0);

    match service
        .get_questions(
            params.subject_id.as_deref(),
            params.topic_id.as_deref(),
            params.exam_id.as_deref(),
            params.difficulty,
            params.question_type,
            Some(true), // only verified
            limit,
            offset,
        )
        .await
    {
        Ok(questions) => (StatusCode::OK, Json(questions)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Get random questions for quiz
pub async fn get_random_questions(
    State(service): State<Arc<QuestionService>>,
    Extension(_claims): Extension<Claims>,
    Query(params): Query<RandomQuestionsQuery>,
) -> impl IntoResponse {
    let count = params.count.unwrap_or(10).min(50);

    match service
        .get_quiz_questions(
            params.subject_id.as_deref(),
            params.topic_id.as_deref(),
            params.exam_id.as_deref(),
            params.difficulty,
            count,
        )
        .await
    {
        Ok(questions) => (StatusCode::OK, Json(questions)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Get question by ID
pub async fn get_question(
    State(service): State<Arc<QuestionService>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    match service.get_question_with_details(&id).await {
        Ok(Some(question)) => (StatusCode::OK, Json(question)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Question not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Create question (admin)
pub async fn create_question(
    State(service): State<Arc<QuestionService>>,
    Extension(_claims): Extension<Claims>,
    Json(req): Json<(CreateQuestionRequest, Vec<CreateQuestionOptionRequest>)>,
) -> impl IntoResponse {
    let (question_req, options) = req;
    match service.create_question(question_req, options).await {
        Ok(question) => (StatusCode::CREATED, Json(question)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Update question (admin)
pub async fn update_question(
    State(service): State<Arc<QuestionService>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
    Json(req): Json<UpdateQuestionRequest>,
) -> impl IntoResponse {
    match service.update_question(&id, req).await {
        Ok(Some(question)) => (StatusCode::OK, Json(question)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Question not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Delete question (admin)
pub async fn delete_question(
    State(service): State<Arc<QuestionService>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    match service.delete_question(&id).await {
        Ok(true) => (StatusCode::NO_CONTENT, Json(serde_json::json!({}))).into_response(),
        Ok(false) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Question not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
