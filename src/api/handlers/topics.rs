//! Topic Handlers

use crate::db::DbPool;
use crate::models::topic::{CreateTopicRequest, Topic, TopicWithStats, UpdateTopicRequest};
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
pub struct TopicQuery {
    pub include_stats: Option<bool>,
}

/// List topics for a subject
pub async fn list_topics(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(subject_id): Path<String>,
    Query(params): Query<TopicQuery>,
) -> impl IntoResponse {
    if params.include_stats.unwrap_or(false) {
        let topics = sqlx::query_as::<_, TopicWithStats>(
            r#"SELECT t.*,
               (SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id) as question_count
               FROM topics t
               WHERE t.subject_id = $1 AND t.is_active = TRUE
               ORDER BY t.sort_order"#,
        )
        .bind(&subject_id)
        .fetch_all(&*pool)
        .await;

        match topics {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    } else {
        let topics = sqlx::query_as::<_, Topic>(
            "SELECT * FROM topics WHERE subject_id = $1 AND is_active = TRUE ORDER BY sort_order",
        )
        .bind(&subject_id)
        .fetch_all(&*pool)
        .await;

        match topics {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    }
}

/// Get topic by ID
pub async fn get_topic(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let topic = sqlx::query_as::<_, Topic>("SELECT * FROM topics WHERE id = $1")
        .bind(&id)
        .fetch_optional(&*pool)
        .await;

    match topic {
        Ok(Some(t)) => (StatusCode::OK, Json(t)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Topic not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Create topic (admin)
pub async fn create_topic(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(subject_id): Path<String>,
    Json(req): Json<CreateTopicRequest>,
) -> impl IntoResponse {
    let mut topic = Topic::new(subject_id, req.name, req.slug);
    if let Some(desc) = req.description {
        topic.description = Some(desc);
    }
    if let Some(order) = req.sort_order {
        topic.sort_order = order;
    }

    let result = sqlx::query(
        "INSERT INTO topics (id, subject_id, name, slug, description, sort_order, is_active, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)"
    )
    .bind(&topic.id)
    .bind(&topic.subject_id)
    .bind(&topic.name)
    .bind(&topic.slug)
    .bind(&topic.description)
    .bind(topic.sort_order)
    .bind(topic.is_active)
    .bind(topic.created_at)
    .bind(topic.updated_at)
    .execute(&*pool)
    .await;

    match result {
        Ok(_) => (StatusCode::CREATED, Json(topic)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Update topic (admin)
pub async fn update_topic(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
    Json(req): Json<UpdateTopicRequest>,
) -> impl IntoResponse {
    let mut topic = sqlx::query_as::<_, Topic>("SELECT * FROM topics WHERE id = $1")
        .bind(&id)
        .fetch_optional(&*pool)
        .await;

    match topic {
        Ok(Some(mut t)) => {
            if let Some(name) = req.name {
                t.name = name;
            }
            if let Some(desc) = req.description {
                t.description = Some(desc);
            }
            if let Some(order) = req.sort_order {
                t.sort_order = order;
            }
            if let Some(active) = req.is_active {
                t.is_active = active;
            }
            t.updated_at = Utc::now();

            let result = sqlx::query(
                "UPDATE topics SET name = $1, description = $2, sort_order = $3, is_active = $4, updated_at = $5 WHERE id = $6"
            )
            .bind(&t.name)
            .bind(&t.description)
            .bind(t.sort_order)
            .bind(t.is_active)
            .bind(t.updated_at)
            .bind(&id)
            .execute(&*pool)
            .await;

            match result {
                Ok(_) => (StatusCode::OK, Json(t)).into_response(),
                Err(e) => (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(serde_json::json!({ "error": e.to_string() })),
                )
                    .into_response(),
            }
        }
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Topic not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Delete topic (admin)
pub async fn delete_topic(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let result = sqlx::query("DELETE FROM topics WHERE id = $1")
        .bind(&id)
        .execute(&*pool)
        .await;

    match result {
        Ok(r) if r.rows_affected() > 0 => {
            (StatusCode::NO_CONTENT, Json(serde_json::json!({}))).into_response()
        }
        Ok(_) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Topic not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
