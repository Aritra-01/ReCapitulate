//! Subject Handlers

use crate::db::DbPool;
use crate::models::subject::{
    CreateSubjectRequest, Subject, SubjectWithStats, UpdateSubjectRequest,
};
use crate::models::user::Claims;
use axum::{
    extract::{Extension, Json, Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
};
use chrono::Utc;
use serde::Deserialize;
use std::sync::Arc;
use ulid::Ulid;

#[derive(Deserialize)]
pub struct SubjectQuery {
    pub include_stats: Option<bool>,
}

/// List subjects
pub async fn list_subjects(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Query(params): Query<SubjectQuery>,
) -> impl IntoResponse {
    if params.include_stats.unwrap_or(false) {
        let subjects = sqlx::query_as::<_, SubjectWithStats>(
            r#"SELECT s.*,
               (SELECT COUNT(*) FROM topics t WHERE t.subject_id = s.id AND t.is_active = TRUE) as topic_count,
               (SELECT COUNT(*) FROM questions q WHERE q.subject_id = s.id) as question_count
               FROM subjects s
               WHERE s.is_active = TRUE
               ORDER BY s.sort_order"#
        )
        .fetch_all(&*pool)
        .await;

        match subjects {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    } else {
        let subjects = sqlx::query_as::<_, Subject>(
            "SELECT * FROM subjects WHERE is_active = TRUE ORDER BY sort_order",
        )
        .fetch_all(&*pool)
        .await;

        match subjects {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    }
}

/// Get subject by ID
pub async fn get_subject(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let subject = sqlx::query_as::<_, Subject>("SELECT * FROM subjects WHERE id = $1")
        .bind(&id)
        .fetch_optional(&*pool)
        .await;

    match subject {
        Ok(Some(s)) => (StatusCode::OK, Json(s)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Subject not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Create subject (admin)
pub async fn create_subject(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Json(req): Json<CreateSubjectRequest>,
) -> impl IntoResponse {
    let mut subject = Subject::new(req.name, req.slug);
    if let Some(desc) = req.description {
        subject.description = Some(desc);
    }
    if let Some(icon) = req.icon {
        subject.icon = Some(icon);
    }
    if let Some(color) = req.color {
        subject.color = Some(color);
    }
    if let Some(order) = req.sort_order {
        subject.sort_order = order;
    }

    let result = sqlx::query(
        "INSERT INTO subjects (id, name, slug, description, icon, color, sort_order, is_active, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)"
    )
    .bind(&subject.id)
    .bind(&subject.name)
    .bind(&subject.slug)
    .bind(&subject.description)
    .bind(&subject.icon)
    .bind(&subject.color)
    .bind(subject.sort_order)
    .bind(subject.is_active)
    .bind(subject.created_at)
    .bind(subject.updated_at)
    .execute(&*pool)
    .await;

    match result {
        Ok(_) => (StatusCode::CREATED, Json(subject)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Update subject (admin)
pub async fn update_subject(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
    Json(req): Json<UpdateSubjectRequest>,
) -> impl IntoResponse {
    let mut subject = sqlx::query_as::<_, Subject>("SELECT * FROM subjects WHERE id = $1")
        .bind(&id)
        .fetch_optional(&*pool)
        .await;

    match subject {
        Ok(Some(mut s)) => {
            if let Some(name) = req.name {
                s.name = name;
            }
            if let Some(desc) = req.description {
                s.description = Some(desc);
            }
            if let Some(icon) = req.icon {
                s.icon = Some(icon);
            }
            if let Some(color) = req.color {
                s.color = Some(color);
            }
            if let Some(order) = req.sort_order {
                s.sort_order = order;
            }
            if let Some(active) = req.is_active {
                s.is_active = active;
            }
            s.updated_at = Utc::now();

            let result = sqlx::query(
                "UPDATE subjects SET name = $1, description = $2, icon = $3, color = $4, sort_order = $5, is_active = $6, updated_at = $7 WHERE id = $8"
            )
            .bind(&s.name)
            .bind(&s.description)
            .bind(&s.icon)
            .bind(&s.color)
            .bind(s.sort_order)
            .bind(s.is_active)
            .bind(s.updated_at)
            .bind(&id)
            .execute(&*pool)
            .await;

            match result {
                Ok(_) => (StatusCode::OK, Json(s)).into_response(),
                Err(e) => (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(serde_json::json!({ "error": e.to_string() })),
                )
                    .into_response(),
            }
        }
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Subject not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Delete subject (admin)
pub async fn delete_subject(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let result = sqlx::query("DELETE FROM subjects WHERE id = $1")
        .bind(&id)
        .execute(&*pool)
        .await;

    match result {
        Ok(r) if r.rows_affected() > 0 => {
            (StatusCode::NO_CONTENT, Json(serde_json::json!({}))).into_response()
        }
        Ok(_) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Subject not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
