//! Authentication Service

use crate::db::repositories::user_repo::{
    change_password, create_user, find_by_email, find_by_id, find_by_reset_token, reset_password,
    set_reset_token, update_last_login, update_user, verify_email,
};
use crate::db::DbPool;
use crate::models::user::{
    AuthResponse, ChangePasswordRequest, Claims, CreateUserRequest, ForgotPasswordRequest,
    LoginRequest, ResetPasswordRequest, UpdateUserRequest, User, UserProfile,
};
use anyhow::Result;
use chrono::{Duration, Utc};
use jsonwebtoken::{decode, encode, DecodingKey, EncodingKey, Header, Validation};
use std::sync::Arc;
use tracing::info;
use ulid::Ulid;

#[derive(Clone)]
pub struct AuthService {
    pool: DbPool,
    jwt_secret: Arc<String>,
    jwt_expiry_hours: i64,
}

impl AuthService {
    pub fn new(pool: DbPool, jwt_secret: String, jwt_expiry_hours: i64) -> Self {
        Self {
            pool,
            jwt_secret: Arc::new(jwt_secret),
            jwt_expiry_hours,
        }
    }

    /// Register a new user
    pub async fn register(&self, req: CreateUserRequest) -> Result<AuthResponse> {
        // Check if email already exists
        if find_by_email(&self.pool, &req.email).await?.is_some() {
            return Err(anyhow::anyhow!("Email already registered"));
        }

        let user = create_user(&self.pool, req).await?;
        let token = self.generate_token(&user)?;
        update_last_login(&self.pool, &user.id).await?;

        Ok(AuthResponse {
            user: user.into(),
            access_token: token,
            token_type: "Bearer".to_string(),
            expires_in: self.jwt_expiry_hours * 3600,
        })
    }

    /// Login user
    pub async fn login(&self, req: LoginRequest) -> Result<AuthResponse> {
        let user = find_by_email(&self.pool, &req.email)
            .await?
            .ok_or_else(|| anyhow::anyhow!("Invalid credentials"))?;

        // Verify password
        use crate::db::repositories::user_repo::verify_password;
        if !verify_password(&req.password, &user.password_hash)? {
            return Err(anyhow::anyhow!("Invalid credentials"));
        }

        let token = self.generate_token(&user)?;
        update_last_login(&self.pool, &user.id).await?;

        Ok(AuthResponse {
            user: user.into(),
            access_token: token,
            token_type: "Bearer".to_string(),
            expires_in: self.jwt_expiry_hours * 3600,
        })
    }

    /// Verify email with token
    pub async fn verify_email(&self, token: &str) -> Result<bool> {
        let user =
            crate::db::repositories::user_repo::find_by_verification_token(&self.pool, token)
                .await?;
        if let Some(user) = user {
            return verify_email(&self.pool, &user.id).await;
        }
        Ok(false)
    }

    /// Request password reset
    pub async fn forgot_password(&self, req: ForgotPasswordRequest) -> Result<()> {
        if let Some(user) = find_by_email(&self.pool, &req.email).await? {
            let token = Ulid::new().to_string();
            let expires = Utc::now() + Duration::hours(1);
            set_reset_token(&self.pool, &user.id, &token, expires).await?;
            // TODO: Send email with reset link
            info!("Password reset token for {}: {}", user.email, token);
        }
        // Always return success to prevent email enumeration
        Ok(())
    }

    /// Reset password with token
    pub async fn reset_password(&self, req: ResetPasswordRequest) -> Result<bool> {
        let user = find_by_reset_token(&self.pool, &req.token).await?;
        if let Some(user) = user {
            return reset_password(&self.pool, &user.id, &req.new_password).await;
        }
        Ok(false)
    }

    /// Change password (authenticated)
    pub async fn change_password(&self, user_id: &str, req: ChangePasswordRequest) -> Result<bool> {
        change_password(
            &self.pool,
            user_id,
            &req.current_password,
            &req.new_password,
        )
        .await
    }

    /// Get current user profile
    pub async fn get_profile(&self, user_id: &str) -> Result<Option<UserProfile>> {
        find_by_id(&self.pool, user_id)
            .await
            .map(|u| u.map(|u| u.into()))
    }

    /// Update user profile
    pub async fn update_profile(
        &self,
        user_id: &str,
        req: UpdateUserRequest,
    ) -> Result<Option<UserProfile>> {
        update_user(&self.pool, user_id, req.full_name, req.avatar_url)
            .await
            .map(|u| u.map(|u| u.into()))
    }

    /// Generate JWT token
    fn generate_token(&self, user: &User) -> Result<String> {
        let claims = Claims::new(
            user.id.clone(),
            user.email.clone(),
            user.role,
            self.jwt_expiry_hours,
        );
        let token = encode(
            &Header::default(),
            &claims,
            &EncodingKey::from_secret(self.jwt_secret.as_bytes()),
        )?;
        Ok(token)
    }

    /// Validate JWT token and return claims
    pub fn validate_token(&self, token: &str) -> Result<Claims> {
        let token_data = decode::<Claims>(
            token,
            &DecodingKey::from_secret(self.jwt_secret.as_bytes()),
            &Validation::default(),
        )?;
        Ok(token_data.claims)
    }
}
