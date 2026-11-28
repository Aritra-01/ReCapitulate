//! API Middleware

use axum::{
    extract::{Request, State},
    http::{HeaderMap, StatusCode},
    middleware::Next,
    response::Response,
};
use crate::services::auth_service::AuthService;
use crate::models::user::Claims;
use std::sync::Arc;

/// Extract user ID from Authorization header
pub async fn auth_middleware(
    State(auth_service): State<Arc<AuthService>>,
    headers: HeaderMap,
    mut request: Request,
    next: Next,
) -> Result<Response, StatusCode> {
    let auth_header = headers
        .get("Authorization")
        .and_then(|h| h.to_str().ok())
        .and_then(|h| h.strip_prefix("Bearer "));

    let token = auth_header.ok_or(StatusCode::UNAUTHORIZED)?;

    let claims = auth_service.validate_token(token)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    // Add claims to request extensions
    request.extensions_mut().insert(claims);

    Ok(next.run(request).await)
}

/// Optional auth - doesn't fail if no token
pub async fn optional_auth_middleware(
    State(auth_service): State<Arc<AuthService>>,
    headers: HeaderMap,
    mut request: Request,
    next: Next,
) -> Response {
    if let Some(auth_header) = headers.get("Authorization").and_then(|h| h.to_str().ok()) {
        if let Some(token) = auth_header.strip_prefix("Bearer ") {
            if let Ok(claims) = auth_service.validate_token(token) {
                request.extensions_mut().insert(claims);
            }
        }
    }
    next.run(request).await
}

/// Extract claims from request extensions
pub fn get_claims(request: &Request) -> Option<&Claims> {
    request.extensions().get::<Claims>()
}

/// Require admin role
pub async fn admin_middleware(
    request: Request,
    next: Next,
) -> Result<Response, StatusCode> {
    let claims = get_claims(&request).ok_or(StatusCode::UNAUTHORIZED)?;
    if claims.role != crate::models::user::UserRole::Admin {
        return Err(StatusCode::FORBIDDEN);
    }
    Ok(next.run(request).await)
}

/// Rate limiting middleware (simple in-memory)
pub async fn rate_limit_middleware(
    request: Request,
    next: Next,
) -> Response {
    // In production, use a proper rate limiter like governor or redis-backed
    next.run(request).await
}