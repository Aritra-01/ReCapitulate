//! Question Note Handlers

use crate::db::DbPool;
use crate::models::note::{CreateNoteRequest, QuestionNote, UpdateNoteRequest};
use crate::models::user::Claims;
use axum::{
    extract::{Extension, Json, Path, State},
    http::StatusCode,
    response::IntoResponse,
};
use chrono::Utc;
use std::sync::Arc;
use ulid::Ulid;

/// List notes for a question
pub async fn list_notes(
    State(pool): State<Arc<DbPool>>,
    Extension(claims): Extension<Claims>,
    Path(question_id): Path<String>,
) -> impl IntoResponse {
    let notes = sqlx::query_as::<_, QuestionNote>(
        "SELECT * FROM question_notes WHERE user_id = $1 AND question_id = $2 ORDER BY created_at DESC"
    )
    .bind(&claims.sub)
    .bind(&question_id)
    .fetch_all(&*pool)
    .await;

    match notes {
        Ok(list) => (StatusCode::OK, Json(list)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Create note
pub async fn create_note(
    State(pool): State<Arc<DbPool>>,
    Extension(claims): Extension<Claims>,
    Path(question_id): Path<String>,
    Json(req): Json<CreateNoteRequest>,
) -> impl IntoResponse {
    let mut note = QuestionNote::new(claims.sub.clone(), question_id, req.content);
    note.is_private = req.is_private.unwrap_or(true);

    let result = sqlx::query(
        "INSERT INTO question_notes (id, user_id, question_id, content, is_private, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT(user_id, question_id) DO UPDATE SET
             content = excluded.content,
             is_private = excluded.is_private,
             updated_at = excluded.updated_at"
    )
    .bind(&note.id)
    .bind(&note.user_id)
    .bind(&note.question_id)
    .bind(&note.content)
    .bind(note.is_private)
    .bind(note.created_at)
    .bind(note.updated_at)
    .execute(&*pool)
    .await;

    match result {
        Ok(_) => (StatusCode::CREATED, Json(note)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Update note
pub async fn update_note(
    State(pool): State<Arc<DbPool>>,
    Extension(claims): Extension<Claims>,
    Path(question_id): Path<String>,
    Json(req): Json<UpdateNoteRequest>,
) -> impl IntoResponse {
    let note = sqlx::query_as::<_, QuestionNote>(
        "SELECT * FROM question_notes WHERE user_id = $1 AND question_id = $2",
    )
    .bind(&claims.sub)
    .bind(&question_id)
    .fetch_optional(&*pool)
    .await;

    match note {
        Ok(Some(mut note)) => {
            if let Some(content) = req.content {
                note.content = content;
            }
            if let Some(is_private) = req.is_private {
                note.is_private = is_private;
            }
            note.updated_at = Utc::now();

            let result = sqlx::query(
                "UPDATE question_notes SET content = $1, is_private = $2, updated_at = $3 WHERE id = $4"
            )
            .bind(&note.content)
            .bind(note.is_private)
            .bind(note.updated_at)
            .bind(&note.id)
            .execute(&*pool)
            .await;

            match result {
                Ok(_) => (StatusCode::OK, Json(note)).into_response(),
                Err(e) => (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(serde_json::json!({ "error": e.to_string() })),
                )
                    .into_response(),
            }
        }
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Note not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Delete note
pub async fn delete_note(
    State(pool): State<Arc<DbPool>>,
    Extension(claims): Extension<Claims>,
    Path(question_id): Path<String>,
) -> impl IntoResponse {
    let result = sqlx::query("DELETE FROM question_notes WHERE user_id = $1 AND question_id = $2")
        .bind(&claims.sub)
        .bind(&question_id)
        .execute(&*pool)
        .await;

    match result {
        Ok(r) if r.rows_affected() > 0 => {
            (StatusCode::NO_CONTENT, Json(serde_json::json!({}))).into_response()
        }
        Ok(_) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Note not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
