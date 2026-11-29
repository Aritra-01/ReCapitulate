//! Bookmark Handlers

use crate::db::DbPool;
use crate::models::bookmark::{Bookmark, CreateBookmarkRequest};
use crate::models::user::Claims;
use axum::{
    extract::{Extension, Json, Path, State},
    http::StatusCode,
    response::IntoResponse,
};
use chrono::Utc;
use std::sync::Arc;
use ulid::Ulid;

/// List user's bookmarks
pub async fn list_bookmarks(
    State(pool): State<Arc<DbPool>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    let bookmarks = sqlx::query_as::<_, Bookmark>(
        "SELECT * FROM bookmarks WHERE user_id = $1 ORDER BY created_at DESC",
    )
    .bind(&claims.sub)
    .fetch_all(&*pool)
    .await;

    match bookmarks {
        Ok(list) => (StatusCode::OK, Json(list)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Create bookmark
pub async fn create_bookmark(
    State(pool): State<Arc<DbPool>>,
    Extension(claims): Extension<Claims>,
    Json(req): Json<CreateBookmarkRequest>,
) -> impl IntoResponse {
    let bookmark = Bookmark::new(claims.sub.clone(), req.question_id);
    if let Some(note) = req.note {
        // Note: Bookmark model doesn't have note field in the simplified version
    }

    let result = sqlx::query(
        "INSERT INTO bookmarks (id, user_id, question_id, created_at) VALUES ($1, $2, $3, $4)
         ON CONFLICT(user_id, question_id) DO NOTHING",
    )
    .bind(&bookmark.id)
    .bind(&bookmark.user_id)
    .bind(&bookmark.question_id)
    .bind(bookmark.created_at)
    .execute(&*pool)
    .await;

    match result {
        Ok(_) => (StatusCode::CREATED, Json(bookmark)).into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Delete bookmark
pub async fn delete_bookmark(
    State(pool): State<Arc<DbPool>>,
    Extension(claims): Extension<Claims>,
    Path(question_id): Path<String>,
) -> impl IntoResponse {
    let result = sqlx::query("DELETE FROM bookmarks WHERE user_id = $1 AND question_id = $2")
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
            Json(serde_json::json!({ "error": "Bookmark not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
