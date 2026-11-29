//! User Repository

use crate::db::DbPool;
use crate::models::user::{Claims, CreateUserRequest, User, UserProfile, UserRole};
use anyhow::Result;
use argon2::password_hash::{rand_core::OsRng, SaltString};
use argon2::{Argon2, PasswordHash, PasswordHasher, PasswordVerifier};
use chrono::{DateTime, Utc};
use sqlx::Row;
use ulid::Ulid;

/// Hash a password using Argon2
pub fn hash_password(password: &str) -> Result<String> {
    let salt = SaltString::generate(&mut OsRng);
    let argon2 = Argon2::default();
    let password_hash = argon2
        .hash_password(password.as_bytes(), &salt)?
        .to_string();
    Ok(password_hash)
}

/// Verify a password against its hash
pub fn verify_password(password: &str, hash: &str) -> Result<bool> {
    let parsed_hash = PasswordHash::new(hash)?;
    let argon2 = Argon2::default();
    Ok(argon2
        .verify_password(password.as_bytes(), &parsed_hash)
        .is_ok())
}

/// Create a new user
pub async fn create_user(pool: &DbPool, req: CreateUserRequest) -> Result<User> {
    let password_hash = hash_password(&req.password)?;
    let user = User::new(req.email, password_hash, req.full_name);

    sqlx::query(
        r#"INSERT INTO users (id, email, password_hash, full_name, role, is_verified, verification_token, created_at, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)"#
    )
    .bind(&user.id)
    .bind(&user.email)
    .bind(&user.password_hash)
    .bind(&user.full_name)
    .bind(user.role as i32)
    .bind(user.is_verified)
    .bind(&user.verification_token)
    .bind(user.created_at)
    .bind(user.updated_at)
    .execute(pool)
    .await?;

    Ok(user)
}

/// Find user by email
pub async fn find_by_email(pool: &DbPool, email: &str) -> Result<Option<User>> {
    let user = sqlx::query_as::<_, User>("SELECT * FROM users WHERE email = $1")
        .bind(email)
        .fetch_optional(pool)
        .await?;
    Ok(user)
}

/// Find user by ID
pub async fn find_by_id(pool: &DbPool, id: &str) -> Result<Option<User>> {
    let user = sqlx::query_as::<_, User>("SELECT * FROM users WHERE id = $1")
        .bind(id)
        .fetch_optional(pool)
        .await?;
    Ok(user)
}

/// Find user by verification token
pub async fn find_by_verification_token(pool: &DbPool, token: &str) -> Result<Option<User>> {
    let user = sqlx::query_as::<_, User>("SELECT * FROM users WHERE verification_token = $1")
        .bind(token)
        .fetch_optional(pool)
        .await?;
    Ok(user)
}

/// Find user by password reset token
pub async fn find_by_reset_token(pool: &DbPool, token: &str) -> Result<Option<User>> {
    let user = sqlx::query_as::<_, User>(
        "SELECT * FROM users WHERE password_reset_token = $1 AND password_reset_expires > $2",
    )
    .bind(token)
    .bind(Utc::now())
    .fetch_optional(pool)
    .await?;
    Ok(user)
}

/// Update user profile
pub async fn update_user(
    pool: &DbPool,
    id: &str,
    full_name: Option<String>,
    avatar_url: Option<String>,
) -> Result<Option<User>> {
    let user = find_by_id(pool, id).await?;
    if let Some(mut user) = user {
        if let Some(name) = full_name {
            user.full_name = Some(name);
        }
        if let Some(avatar) = avatar_url {
            user.avatar_url = Some(avatar);
        }
        user.updated_at = Utc::now();

        sqlx::query(
            "UPDATE users SET full_name = $1, avatar_url = $2, updated_at = $3 WHERE id = $4",
        )
        .bind(&user.full_name)
        .bind(&user.avatar_url)
        .bind(user.updated_at)
        .bind(id)
        .execute(pool)
        .await?;

        return Ok(Some(user));
    }
    Ok(None)
}

/// Update last login
pub async fn update_last_login(pool: &DbPool, id: &str) -> Result<()> {
    sqlx::query("UPDATE users SET last_login = $1, updated_at = $1 WHERE id = $2")
        .bind(Utc::now())
        .bind(id)
        .execute(pool)
        .await?;
    Ok(())
}

/// Verify user email
pub async fn verify_email(pool: &DbPool, id: &str) -> Result<bool> {
    let result = sqlx::query(
        "UPDATE users SET is_verified = TRUE, verification_token = NULL, updated_at = $1 WHERE id = $2"
    )
    .bind(Utc::now())
    .bind(id)
    .execute(pool)
    .await?;
    Ok(result.rows_affected() > 0)
}

/// Set password reset token
pub async fn set_reset_token(
    pool: &DbPool,
    id: &str,
    token: &str,
    expires: DateTime<Utc>,
) -> Result<()> {
    sqlx::query(
        "UPDATE users SET password_reset_token = $1, password_reset_expires = $2, updated_at = $3 WHERE id = $4"
    )
    .bind(token)
    .bind(expires)
    .bind(Utc::now())
    .bind(id)
    .execute(pool)
    .await?;
    Ok(())
}

/// Reset password
pub async fn reset_password(pool: &DbPool, id: &str, new_password: &str) -> Result<bool> {
    let password_hash = hash_password(new_password)?;
    let result = sqlx::query(
        "UPDATE users SET password_hash = $1, password_reset_token = NULL, password_reset_expires = NULL, updated_at = $2 WHERE id = $3"
    )
    .bind(password_hash)
    .bind(Utc::now())
    .bind(id)
    .execute(pool)
    .await?;
    Ok(result.rows_affected() > 0)
}

/// Change password
pub async fn change_password(pool: &DbPool, id: &str, current: &str, new: &str) -> Result<bool> {
    let user = find_by_id(pool, id)
        .await?
        .ok_or_else(|| anyhow::anyhow!("User not found"))?;

    if !verify_password(current, &user.password_hash)? {
        return Ok(false);
    }

    reset_password(pool, id, new).await
}

/// Get all users (admin)
pub async fn list_users(pool: &DbPool, limit: i64, offset: i64) -> Result<Vec<UserProfile>> {
    let users = sqlx::query_as::<_, UserProfile>(
        "SELECT id, email, full_name, avatar_url, role, is_verified, created_at FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2"
    )
    .bind(limit)
    .bind(offset)
    .fetch_all(pool)
    .await?;
    Ok(users)
}

/// Delete user (admin)
pub async fn delete_user(pool: &DbPool, id: &str) -> Result<bool> {
    let result = sqlx::query("DELETE FROM users WHERE id = $1")
        .bind(id)
        .execute(pool)
        .await?;
    Ok(result.rows_affected() > 0)
}
