//! Database migrations

use anyhow::Result;
use sqlx::SqlitePool;
use tracing::{info, warn};

/// Seed initial data after migrations
pub async fn seed_data(pool: &SqlitePool) -> Result<()> {
    info!("Seeding initial data...");

    // Check if data already exists
    let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM subjects")
        .fetch_one(pool)
        .await
        .unwrap_or(0);

    if count > 0 {
        info!("Data already seeded, skipping");
        return Ok(());
    }

    // Seed default subjects
    let subjects = vec![
        (
            "Physics",
            "physics",
            "Physics for competitive exams",
            "atom",
            "#E74C3C",
            1,
        ),
        (
            "Chemistry",
            "chemistry",
            "Chemistry for competitive exams",
            "flask-conical",
            "#27AE60",
            2,
        ),
        (
            "Mathematics",
            "mathematics",
            "Mathematics for competitive exams",
            "calculator",
            "#3498DB",
            3,
        ),
        (
            "Biology",
            "biology",
            "Biology for competitive exams",
            "dna",
            "#E67E22",
            4,
        ),
        (
            "Computer Science",
            "computer-science",
            "Computer Science concepts",
            "cpu",
            "#9B59B6",
            5,
        ),
    ];

    for (name, slug, desc, icon, color, order) in subjects {
        sqlx::query(
            r#"INSERT INTO subjects (id, name, slug, description, icon, color, sort_order)
               VALUES ($1, $2, $3, $4, $5, $6, $7)"#,
        )
        .bind(ulid::Ulid::new().to_string())
        .bind(name)
        .bind(slug)
        .bind(desc)
        .bind(icon)
        .bind(color)
        .bind(order)
        .execute(pool)
        .await?;
    }

    // Seed default exams
    let exams = vec![
        (
            "JEE Main",
            "jee-main",
            "Joint Entrance Examination Main",
            "entrance",
            180,
            300,
            true,
            0.25,
        ),
        (
            "JEE Advanced",
            "jee-advanced",
            "Joint Entrance Examination Advanced",
            "entrance",
            180,
            360,
            true,
            0.0,
        ),
        (
            "NEET UG",
            "neet-ug",
            "National Eligibility cum Entrance Test Undergraduate",
            "entrance",
            200,
            720,
            true,
            0.25,
        ),
        (
            "UPSC CSE",
            "upsc-cse",
            "Union Public Service Commission Civil Services Examination",
            "competitive",
            180,
            250,
            false,
            0.0,
        ),
        (
            "GATE",
            "gate",
            "Graduate Aptitude Test in Engineering",
            "entrance",
            180,
            100,
            true,
            0.33,
        ),
        (
            "SSC CGL",
            "ssc-cgl",
            "Staff Selection Commission Combined Graduate Level",
            "competitive",
            60,
            200,
            true,
            0.25,
        ),
    ];

    for (name, slug, full_name, exam_type, duration, marks, neg_marking, neg_ratio) in exams {
        sqlx::query(
            r#"INSERT INTO exams (id, name, slug, full_name, exam_type, duration_minutes, total_marks, negative_marking, negative_marking_ratio)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)"#
        )
        .bind(ulid::Ulid::new().to_string())
        .bind(name)
        .bind(slug)
        .bind(full_name)
        .bind(exam_type)
        .bind(duration)
        .bind(marks)
        .bind(neg_marking)
        .bind(neg_ratio)
        .execute(pool)
        .await?;
    }

    // Seed default achievements
    let achievements = vec![
        (
            "first_question",
            "First Step",
            "Attempted your first question",
            "🎯",
            "questions_attempted",
            1,
            "common",
            10,
        ),
        (
            "questions_10",
            "Getting Started",
            "Attempted 10 questions",
            "📚",
            "questions_attempted",
            10,
            "common",
            50,
        ),
        (
            "questions_100",
            "Centurion",
            "Attempted 100 questions",
            "💯",
            "questions_attempted",
            100,
            "rare",
            200,
        ),
        (
            "questions_1000",
            "Question Master",
            "Attempted 1000 questions",
            "🏆",
            "questions_attempted",
            1000,
            "epic",
            1000,
        ),
        (
            "streak_3",
            "Consistency",
            "3 day streak",
            "🔥",
            "streak",
            3,
            "common",
            50,
        ),
        (
            "streak_7",
            "Week Warrior",
            "7 day streak",
            "📅",
            "streak",
            7,
            "rare",
            100,
        ),
        (
            "streak_30",
            "Monthly Master",
            "30 day streak",
            "🗓️",
            "streak",
            30,
            "epic",
            500,
        ),
        (
            "streak_100",
            "Century Streak",
            "100 day streak",
            "💯",
            "streak",
            100,
            "legendary",
            2000,
        ),
        (
            "accuracy_80",
            "Sharp Shooter",
            "80% accuracy over 50 questions",
            "🎯",
            "accuracy",
            80,
            "rare",
            200,
        ),
        (
            "accuracy_90",
            "Perfectionist",
            "90% accuracy over 100 questions",
            "💎",
            "accuracy",
            90,
            "epic",
            500,
        ),
        (
            "topic_master_1",
            "Topic Novice",
            "Mastered first topic",
            "🌱",
            "topic_mastery",
            1,
            "common",
            50,
        ),
        (
            "topic_master_10",
            "Topic Expert",
            "Mastered 10 topics",
            "🌳",
            "topic_mastery",
            10,
            "rare",
            200,
        ),
        (
            "mock_test_1",
            "Test Taker",
            "Completed first mock test",
            "📝",
            "mock_test_score",
            1,
            "common",
            100,
        ),
        (
            "mock_test_10",
            "Test Veteran",
            "Completed 10 mock tests",
            "📊",
            "mock_test_score",
            10,
            "rare",
            500,
        ),
        (
            "early_bird",
            "Early Bird",
            "Studied before 6 AM",
            "🌅",
            "early_bird",
            1,
            "common",
            50,
        ),
        (
            "night_owl",
            "Night Owl",
            "Studied after 11 PM",
            "🦉",
            "night_owl",
            1,
            "common",
            50,
        ),
    ];

    for (code, name, desc, icon, criteria_type, criteria_value, rarity, xp) in achievements {
        sqlx::query(
            r#"INSERT INTO achievements (id, code, name, description, icon, criteria_type, criteria_value, rarity, xp_reward)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)"#
        )
        .bind(ulid::Ulid::new().to_string())
        .bind(code)
        .bind(name)
        .bind(desc)
        .bind(icon)
        .bind(criteria_type)
        .bind(criteria_value)
        .bind(rarity)
        .bind(xp)
        .execute(pool)
        .await?;
    }

    info!("Initial data seeded successfully");
    Ok(())
}

/// Verify database integrity
#[allow(dead_code)]
pub async fn verify_database(pool: &SqlitePool) -> Result<()> {
    // Check critical tables exist
    let tables = vec!["users", "subjects", "exams", "questions", "question_papers"];
    for table in tables {
        let exists: bool = sqlx::query_scalar(
            "SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name=?1)",
        )
        .bind(table)
        .fetch_one(pool)
        .await?;
        if !exists {
            warn!("Critical table '{}' is missing!", table);
        }
    }
    Ok(())
}
