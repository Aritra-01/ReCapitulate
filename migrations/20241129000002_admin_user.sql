-- Admin user creation
-- Fixed ULID for admin user: 01J2K3L4M5N6P7Q8R9S0T1V2W3
-- Email: aridrive831@gmail.com
-- Password: Admin@2024!SecureKey#ReCapitulate
-- Role: Admin

INSERT INTO users (id, email, password_hash, full_name, role, is_verified, verification_token, created_at, updated_at)
VALUES (
    '01J2K3L4M5N6P7Q8R9S0T1V2W3',
    'aridrive831@gmail.com',
    '$argon2id$v=19$m=19456,t=2,p=1$B6fSA3ObduPEBu0CXYRRxw$p9cIbp4H1dGnwp5pGD1otFrAq9Jxj0XGYm0TGe1vW8Y',
    'Admin User',
    'admin',
    1,
    NULL,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
ON CONFLICT (email) DO UPDATE SET
    password_hash = excluded.password_hash,
    role = excluded.role,
    is_verified = excluded.is_verified,
    updated_at = CURRENT_TIMESTAMP;