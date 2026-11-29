//! Question Paper Handlers

use crate::db::DbPool;
use crate::models::question_paper::{
    CreateQuestionPaperRequest, QuestionPaper, QuestionPaperWithDetails, SubjectQuestionCount,
    UpdateQuestionPaperRequest,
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
pub struct PaperQuery {
    pub include_details: Option<bool>,
}

/// List question papers for an exam
pub async fn list_papers(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(exam_id): Path<String>,
    Query(params): Query<PaperQuery>,
) -> impl IntoResponse {
    if params.include_details.unwrap_or(false) {
        let papers = sqlx::query_as::<_, QuestionPaperWithDetails>(
            r#"SELECT qp.*, e.name as exam_name,
               (SELECT json_group_array(json_object('subject_id', s.id, 'subject_name', s.name, 'question_count', cnt))
                FROM (
                    SELECT q.subject_id, COUNT(*) as cnt
                    FROM questions q
                    WHERE q.question_paper_id = qp.id
                    GROUP BY q.subject_id
                ) sub
                JOIN subjects s ON s.id = sub.subject_id
               ) as subject_breakdown
               FROM question_papers qp
               JOIN exams e ON e.id = qp.exam_id
               WHERE qp.exam_id = $1
               ORDER BY qp.year DESC"#
        )
        .bind(&exam_id)
        .fetch_all(&*pool)
        .await;

        match papers {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    } else {
        let papers = sqlx::query_as::<_, QuestionPaper>(
            "SELECT * FROM question_papers WHERE exam_id = $1 ORDER BY year DESC",
        )
        .bind(&exam_id)
        .fetch_all(&*pool)
        .await;

        match papers {
            Ok(list) => (StatusCode::OK, Json(list)).into_response(),
            Err(e) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": e.to_string() })),
            )
                .into_response(),
        }
    }
}

/// Get question paper by ID
pub async fn get_paper(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let paper = sqlx::query_as::<_, QuestionPaper>("SELECT * FROM question_papers WHERE id = $1")
        .bind(&id)
        .fetch_optional(&*pool)
        .await;

    match paper {
        Ok(Some(p)) => (StatusCode::OK, Json(p)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Question paper not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Create question paper (admin)
pub async fn create_paper(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(exam_id): Path<String>,
    Json(req): Json<CreateQuestionPaperRequest>,
) -> impl IntoResponse {
    let mut paper = QuestionPaper::new(exam_id, req.year, req.total_questions);
    if let Some(session) = req.session {
        paper.session = Some(session);
    }
    if let Some(code) = req.paper_code {
        paper.paper_code = Some(code);
    }
    if let Some(title) = req.title {
        paper.title = Some(title);
    }
    if let Some(desc) = req.description {
        paper.description = Some(desc);
    }
    if let Some(marks) = req.total_marks {
        paper.total_marks = Some(marks);
    }
    if let Some(duration) = req.duration_minutes {
        paper.duration_minutes = Some(duration);
    }
    if let Some(pdf) = req.pdf_url {
        paper.pdf_url = Some(pdf);
    }
    if let Some(sol) = req.solution_url {
        paper.solution_url = Some(sol);
    }

    let result = sqlx::query(
        r#"INSERT INTO question_papers (id, exam_id, year, session, paper_code, title, description, total_questions, total_marks, duration_minutes, pdf_url, solution_url, is_published, created_at, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)"#
    )
    .bind(&paper.id)
    .bind(&paper.exam_id)
    .bind(paper.year)
    .bind(&paper.session)
    .bind(&paper.paper_code)
    .bind(&paper.title)
    .bind(&paper.description)
    .bind(paper.total_questions)
    .bind(paper.total_marks)
    .bind(paper.duration_minutes)
    .bind(&paper.pdf_url)
    .bind(&paper.solution_url)
    .bind(paper.is_published)
    .bind(paper.created_at)
    .bind(paper.updated_at)
    .execute(&*pool)
    .await;

    match result {
        Ok(_) => (StatusCode::CREATED, Json(paper)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Update question paper (admin)
pub async fn update_paper(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
    Json(req): Json<UpdateQuestionPaperRequest>,
) -> impl IntoResponse {
    let mut paper =
        sqlx::query_as::<_, QuestionPaper>("SELECT * FROM question_papers WHERE id = $1")
            .bind(&id)
            .fetch_optional(&*pool)
            .await;

    match paper {
        Ok(Some(mut p)) => {
            if let Some(year) = req.year {
                p.year = year;
            }
            if let Some(session) = req.session {
                p.session = Some(session);
            }
            if let Some(code) = req.paper_code {
                p.paper_code = Some(code);
            }
            if let Some(title) = req.title {
                p.title = Some(title);
            }
            if let Some(desc) = req.description {
                p.description = Some(desc);
            }
            if let Some(total) = req.total_questions {
                p.total_questions = total;
            }
            if let Some(marks) = req.total_marks {
                p.total_marks = Some(marks);
            }
            if let Some(duration) = req.duration_minutes {
                p.duration_minutes = Some(duration);
            }
            if let Some(pdf) = req.pdf_url {
                p.pdf_url = Some(pdf);
            }
            if let Some(sol) = req.solution_url {
                p.solution_url = Some(sol);
            }
            if let Some(published) = req.is_published {
                p.is_published = published;
            }
            p.updated_at = Utc::now();

            let result = sqlx::query(
                r#"UPDATE question_papers SET year = $1, session = $2, paper_code = $3, title = $4, description = $5, total_questions = $6, total_marks = $7, duration_minutes = $8, pdf_url = $9, solution_url = $10, is_published = $11, updated_at = $12 WHERE id = $13"#
            )
            .bind(p.year)
            .bind(&p.session)
            .bind(&p.paper_code)
            .bind(&p.title)
            .bind(&p.description)
            .bind(p.total_questions)
            .bind(p.total_marks)
            .bind(p.duration_minutes)
            .bind(&p.pdf_url)
            .bind(&p.solution_url)
            .bind(p.is_published)
            .bind(p.updated_at)
            .bind(&id)
            .execute(&*pool)
            .await;

            match result {
                Ok(_) => (StatusCode::OK, Json(p)).into_response(),
                Err(e) => (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(serde_json::json!({ "error": e.to_string() })),
                )
                    .into_response(),
            }
        }
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Question paper not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Delete question paper (admin)
pub async fn delete_paper(
    State(pool): State<Arc<DbPool>>,
    Extension(_claims): Extension<Claims>,
    Path(id): Path<String>,
) -> impl IntoResponse {
    let result = sqlx::query("DELETE FROM question_papers WHERE id = $1")
        .bind(&id)
        .execute(&*pool)
        .await;

    match result {
        Ok(r) if r.rows_affected() > 0 => {
            (StatusCode::NO_CONTENT, Json(serde_json::json!({}))).into_response()
        }
        Ok(_) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "Question paper not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
