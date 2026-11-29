//! API Middleware

use crate::models::user::Claims;
use crate::services::auth_service::AuthService;
use axum::{
    extract::{Request, State},
    http::{HeaderMap, StatusCode},
    middleware::Next,
    response::Response,
};
use governor::{Quota, RateLimiter};
use std::num::NonZeroU32;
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

    let claims = auth_service
        .validate_token(token)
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
#[allow(dead_code)]
pub fn get_claims(request: &Request) -> Option<&Claims> {
    request.extensions().get::<Claims>()
}

/// Require admin role
#[allow(dead_code)]
pub async fn admin_middleware(request: Request, next: Next) -> Result<Response, StatusCode> {
    let claims = get_claims(&request).ok_or(StatusCode::UNAUTHORIZED)?;
    if claims.role != crate::models::user::UserRole::Admin {
        return Err(StatusCode::FORBIDDEN);
    }
    Ok(next.run(request).await)
}

/// Rate limiter state for different endpoint groups
#[derive(Clone)]
pub struct RateLimiterState {
    pub auth_limiter:
        Arc<RateLimiter<gov::state::NotKeyed, gov::state::InMemoryState, gov::clock::DefaultClock>>,
    pub api_limiter:
        Arc<RateLimiter<gov::state::NotKeyed, gov::state::InMemoryState, gov::clock::DefaultClock>>,
}

impl RateLimiterState {
    pub fn new() -> Self {
        // Auth endpoints: 5 requests per minute
        let auth_quota = Quota::per_minute(NonZeroU32::new(5).unwrap());
        // API endpoints: 100 requests per minute
        let api_quota = Quota::per_minute(NonZeroU32::new(100).unwrap());

        Self {
            auth_limiter: Arc::new(RateLimiter::direct(auth_quota)),
            api_limiter: Arc::new(RateLimiter::direct(api_quota)),
        }
    }
}

/// Strict rate limiting for auth endpoints (5 req/min)
pub async fn auth_rate_limit_middleware(
    State(rate_limiter): State<Arc<RateLimiterState>>,
    request: Request,
    next: Next,
) -> Result<Response, StatusCode> {
    rate_limiter
        .auth_limiter
        .check()
        .map_err(|_| StatusCode::TOO_MANY_REQUESTS)?;
    Ok(next.run(request).await)
}

/// Standard rate limiting for API endpoints (100 req/min)
pub async fn api_rate_limit_middleware(
    State(rate_limiter): State<Arc<RateLimiterState>>,
    request: Request,
    next: Next,
) -> Result<Response, StatusCode> {
    rate_limiter
        .api_limiter
        .check()
        .map_err(|_| StatusCode::TOO_MANY_REQUESTS)?;
    Ok(next.run(request).await)
}

// Governor module alias
mod gov {
    pub use governor::*;
}
