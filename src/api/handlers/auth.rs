//! Auth Handlers

use crate::models::user::Claims;
use crate::models::user::{
    AuthResponse, ChangePasswordRequest, CreateUserRequest, ForgotPasswordRequest, LoginRequest,
    ResetPasswordRequest, UpdateUserRequest, UserProfile,
};
use crate::services::auth_service::AuthService;
use axum::{
    extract::{Extension, Json, State},
    http::StatusCode,
    response::IntoResponse,
};
use std::sync::Arc;

/// Register a new user
pub async fn register(
    State(auth_service): State<Arc<AuthService>>,
    Json(req): Json<CreateUserRequest>,
) -> impl IntoResponse {
    match auth_service.register(req).await {
        Ok(response) => (StatusCode::CREATED, Json(response)).into_response(),
        Err(e) => (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Login user
pub async fn login(
    State(auth_service): State<Arc<AuthService>>,
    Json(req): Json<LoginRequest>,
) -> impl IntoResponse {
    match auth_service.login(req).await {
        Ok(response) => (StatusCode::OK, Json(response)).into_response(),
        Err(e) => (
            StatusCode::UNAUTHORIZED,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Verify email
pub async fn verify_email(
    State(auth_service): State<Arc<AuthService>>,
    Json(req): Json<serde_json::Value>,
) -> impl IntoResponse {
    let token = req.get("token").and_then(|v| v.as_str()).unwrap_or("");
    match auth_service.verify_email(token).await {
        Ok(success) => {
            if success {
                (
                    StatusCode::OK,
                    Json(serde_json::json!({ "message": "Email verified successfully" })),
                )
                    .into_response()
            } else {
                (
                    StatusCode::BAD_REQUEST,
                    Json(serde_json::json!({ "error": "Invalid or expired token" })),
                )
                    .into_response()
            }
        }
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Forgot password
pub async fn forgot_password(
    State(auth_service): State<Arc<AuthService>>,
    Json(req): Json<ForgotPasswordRequest>,
) -> impl IntoResponse {
    match auth_service.forgot_password(req).await {
        Ok(_) => (
            StatusCode::OK,
            Json(
                serde_json::json!({ "message": "If the email exists, a reset link has been sent" }),
            ),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Reset password
pub async fn reset_password(
    State(auth_service): State<Arc<AuthService>>,
    Json(req): Json<ResetPasswordRequest>,
) -> impl IntoResponse {
    match auth_service.reset_password(req).await {
        Ok(success) => {
            if success {
                (
                    StatusCode::OK,
                    Json(serde_json::json!({ "message": "Password reset successfully" })),
                )
                    .into_response()
            } else {
                (
                    StatusCode::BAD_REQUEST,
                    Json(serde_json::json!({ "error": "Invalid or expired token" })),
                )
                    .into_response()
            }
        }
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Get current user profile
pub async fn get_profile(
    State(auth_service): State<Arc<AuthService>>,
    Extension(claims): Extension<Claims>,
) -> impl IntoResponse {
    match auth_service.get_profile(&claims.sub).await {
        Ok(Some(profile)) => (StatusCode::OK, Json(profile)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "User not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Update user profile
pub async fn update_profile(
    State(auth_service): State<Arc<AuthService>>,
    Extension(claims): Extension<Claims>,
    Json(req): Json<UpdateUserRequest>,
) -> impl IntoResponse {
    match auth_service.update_profile(&claims.sub, req).await {
        Ok(Some(profile)) => (StatusCode::OK, Json(profile)).into_response(),
        Ok(None) => (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "error": "User not found" })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}

/// Change password
pub async fn change_password(
    State(auth_service): State<Arc<AuthService>>,
    Extension(claims): Extension<Claims>,
    Json(req): Json<ChangePasswordRequest>,
) -> impl IntoResponse {
    match auth_service.change_password(&claims.sub, req).await {
        Ok(success) => {
            if success {
                (
                    StatusCode::OK,
                    Json(serde_json::json!({ "message": "Password changed successfully" })),
                )
                    .into_response()
            } else {
                (
                    StatusCode::BAD_REQUEST,
                    Json(serde_json::json!({ "error": "Current password is incorrect" })),
                )
                    .into_response()
            }
        }
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": e.to_string() })),
        )
            .into_response(),
    }
}
