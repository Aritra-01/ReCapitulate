//! Exam Handlers

use crate::db::DbPool;
use crate::models::exam::{CreateExamRequest, Exam, ExamType, ExamWithStats, UpdateExamRequest};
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
pub struct ExamQuery {
    pub include_stats: Option<bool>,
}

/// List exams
pub async fn list_exams(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Query(params): Query<ExamQuery>,
) -> impl IntoResponse {
    if params.include_stats.unwrap_or(false) {
        let exams = sqlx::query_as::<_, ExamWithStats>(
            r#"SELECT e.*,
               (SELECT COUNT(*) FROM question_papers qp WHERE qp.exam_id = e.id) as paper_count,
               (SELECT COUNT(*) FROM questions q WHERE q.exam_id = e.id) as question_count
               FROM exams e
               WHERE e.is_active = TRUE
               ORDER BY e.name"#,
        )
        .fetch_all(&*pool)
        .await;

        match exams {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    } else {
        let exams =
            sqlx::query_as::<_, Exam>("SELECT * FROM exams WHERE is_active = TRUE ORDER BY name")
                .fetch_all(&*pool)
                .await;

        match exams {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    }
}

/// Get exam by ID
pub async fn get_exam(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let exam = sqlx::query_as::<_, Exam>("SELECT * FROM exams WHERE id = $1")
        .bind(&id)
        .fetch_optional(&*pool)
        .await;

    match exam {
        Ok(Some(e)) => (StatusCode::OK, Json(e)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Exam not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Create exam (admin)
pub async fn create_exam(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Json(req): Json<CreateExamRequest>,
) -> impl IntoResponse {
    let mut exam = Exam::new(req.name, req.slug, req.exam_type);
    if let Some(full_name) = req.full_name {
        exam.full_name = Some(full_name);
    }
    if let Some(desc) = req.description {
        exam.description = Some(desc);
    }
    if let Some(duration) = req.duration_minutes {
        exam.duration_minutes = Some(duration);
    }
    if let Some(marks) = req.total_marks {
        exam.total_marks = Some(marks);
    }
    if let Some(neg) = req.negative_marking {
        exam.negative_marking = neg;
    }
    if let Some(ratio) = req.negative_marking_ratio {
        exam.negative_marking_ratio = Some(ratio);
    }

    let result = sqlx::query(
        r#"INSERT INTO exams (id, name, slug, full_name, description, exam_type, duration_minutes, total_marks, negative_marking, negative_marking_ratio, is_active, created_at, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)"#
    )
    .bind(&exam.id)
    .bind(&exam.name)
    .bind(&exam.slug)
    .bind(&exam.full_name)
    .bind(&exam.description)
    .bind(exam.exam_type as i32)
    .bind(exam.duration_minutes)
    .bind(exam.total_marks)
    .bind(exam.negative_marking)
    .bind(exam.negative_marking_ratio)
    .bind(exam.is_active)
    .bind(exam.created_at)
    .bind(exam.updated_at)
    .execute(&*pool)
    .await;

    match result {
        Ok(_) => (StatusCode::CREATED, Json(exam)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Update exam (admin)
pub async fn update_exam(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
    Json(req): Json<UpdateExamRequest>,
) -> impl IntoResponse {
    let mut exam = sqlx::query_as::<_, Exam>("SELECT * FROM exams WHERE id = $1")
        .bind(&id)
        .fetch_optional(&*pool)
        .await;

    match exam {
        Ok(Some(mut e)) => {
            if let Some(name) = req.name {
                e.name = name;
            }
            if let Some(full_name) = req.full_name {
                e.full_name = Some(full_name);
            }
            if let Some(desc) = req.description {
                e.description = Some(desc);
            }
            if let Some(exam_type) = req.exam_type {
                e.exam_type = exam_type;
            }
            if let Some(duration) = req.duration_minutes {
                e.duration_minutes = Some(duration);
            }
            if let Some(marks) = req.total_marks {
                e.total_marks = Some(marks);
            }
            if let Some(neg) = req.negative_marking {
                e.negative_marking = neg;
            }
            if let Some(ratio) = req.negative_marking_ratio {
                e.negative_marking_ratio = Some(ratio);
            }
            if let Some(active) = req.is_active {
                e.is_active = active;
            }
            e.updated_at = Utc::now();

            let result = sqlx::query(
                r#"UPDATE exams SET name = $1, full_name = $2, description = $3, exam_type = $4, duration_minutes = $5, total_marks = $6, negative_marking = $7, negative_marking_ratio = $8, is_active = $9, updated_at = $10 WHERE id = $11"#
            )
            .bind(&e.name)
            .bind(&e.full_name)
            .bind(&e.description)
            .bind(e.exam_type as i32)
            .bind(e.duration_minutes)
            .bind(e.total_marks)
            .bind(e.negative_marking)
            .bind(e.negative_marking_ratio)
            .bind(e.is_active)
            .bind(e.updated_at)
            .bind(&id)
            .execute(&*pool)
            .await;

            match result {
                Ok(_) => (StatusCode::OK, Json(e)).into_response(),
                Err(e) => (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(serde_json::json!({ "error": e.to_string() })),
                )
                    .into_response(),
            }
        }
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Exam not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Delete exam (admin)
pub async fn delete_exam(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let result = sqlx::query("DELETE FROM exams WHERE id = $1")
        .bind(&id)
        .execute(&*pool)
        .await;

    match result {
        Ok(r) if r.rows_affected() > 0 => {
            (StatusCode::NO_CONTENT, Json(serde_json::json!({}))).into_response()
        }
        Ok(_) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Exam not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
