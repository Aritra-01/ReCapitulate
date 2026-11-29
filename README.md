# ReCapitulate — Your Personal PYQ Master

> **Spaced Repetition meets Previous Year Questions** — A full-stack exam preparation platform built with Rust, React, and modern web technologies.

[![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org/)
[![Axum](https://img.shields.io/badge/Axum-000000?style=for-the-badge&logo=axum&logoColor=white)](https://github.com/tokio-rs/axum)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![SQLx](https://img.shields.io/badge/SQLx-000000?style=for-the-badge&logo=rust&logoColor=white)](https://github.com/launchbadge/sqlx)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen?style=for-the-badge)](https://github.com/Aritra-01/ReCapitulate/actions)

---

## 🌟 Why ReCapitulate?

Studying for exams is hard. Remembering what you studied is harder. **ReCapitulate** combines the power of **Previous Year Questions (PYQs)** with **SM-2 Spaced Repetition** to help you:

- 🎯 **Focus on what matters** — Practice actual exam questions, not theoretical fluff
- 🧠 **Retain forever** — SM-2 algorithm schedules reviews at optimal intervals
- 📊 **Track progress** — Visual mastery levels, streaks, and analytics
- 🏆 **Stay motivated** — Achievements, leaderboards, and daily streaks
- 📱 **Study anywhere** — Responsive design works on mobile, tablet, desktop

---

## ✨ Features

### 🔐 Authentication & Security
- **JWT-based auth** with access + refresh tokens
- **Argon2id** password hashing (OWASP recommended)
- **Email verification** & password reset flows
- **Rate limiting** (5 req/min auth, 100 req/min API)
- **Role-based access** (User, Admin)

### 📚 Question Bank
- **Subjects → Topics → Questions** hierarchy
- **Multiple question types**: MCQ, Multiple Select, Numerical, True/False, Fill in the Blanks
- **Difficulty levels**: Easy, Medium, Hard
- **Rich metadata**: Marks, negative marks, explanation, solution video, tags, source year/paper
- **Admin CRUD** for question management

### 🎮 Quiz Engine
- **Practice mode** — Instant feedback, unlimited attempts
- **Mock Test mode** — Timed, exam-like experience
- **Subject/Topic/Exam filtered** question selection
- **Real-time progress** — Question navigator, timer, flag for review
- **Detailed results** — Score breakdown, time analysis, answer review

### 🧠 Spaced Repetition (SM-2)
- **Automatic scheduling** based on answer quality (0-5)
- **Due questions queue** — Never forget what you learned
- **Easiness factor** adapts to your performance
- **Retention analytics** — Track your memory strength

### 📈 Progress Tracking
- **Subject/Topic/Exam mastery** levels (0-100%)
- **Visual dashboards** with charts and statistics
- **Mock test history** — Average, best scores, trends
- **Study time analytics**

### 🏆 Gamification
- **Achievements** — First quiz, streaks, mastery milestones, speed demon, perfectionist
- **Daily streaks** — Build consistency, climb leaderboards
- **Global leaderboard** — Compete with other learners

### 🔖 Personal Tools
- **Bookmarks** — Save tricky questions for later
- **Private notes** — Annotate questions with your insights
- **Dark/Light mode** — Easy on the eyes

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      ReCapitulate                           │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React 18 + TypeScript + Vite)                   │
│  ├── TanStack Query v5  — Server state management          │
│  ├── Zustand            — Client state (auth, UI, quiz)    │
│  ├── React Router v6    — SPA routing                      │
│  ├── Tailwind CSS       — Utility-first styling            │
│  ├── Radix UI           — Accessible primitives            │
│  └── Lucide React       — Beautiful icons                  │
├─────────────────────────────────────────────────────────────┤
│  Backend (Rust 2021 + Axum + SQLx)                         │
│  ├── Axum               — Modern async web framework       │
│  ├── SQLx               — Compile-time checked SQL         │
│  ├── Argon2             — Secure password hashing          │
│  ├── JSON Web Tokens    — Stateless authentication         │
│  ├── Governor           — Token bucket rate limiting       │
│  └── SM-2 Algorithm     — Spaced repetition scheduling     │
├─────────────────────────────────────────────────────────────┤
│  Database (SQLite + SQLx Migrations)                       │
│  ├── 20+ tables with full referential integrity            │
│  ├── ULID primary keys (sortable, URL-safe)                │
│  ├── Optimized indexes for query patterns                  │
│  └── Triggers for updated_at timestamps                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- **Rust 1.75+** (`rustup update`)
- **Node.js 18+** & **npm 9+**
- **SQLite 3** (bundled with sqlx)

### Backend Setup
```bash
# Clone the repository
git clone https://github.com/Aritra-01/ReCapitulate.git
cd ReCapitulate

# Configure environment
cp .env.example .env
# Edit .env with your settings (JWT_SECRET, DATABASE_URL, etc.)

# Run migrations & start server
cargo sqlx migrate run
cargo run --release
# Server runs on http://localhost:3000
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Development server (with HMR)
npm run dev
# Runs on http://localhost:5173

# Production build
npm run build
# Output in frontend/dist/
```

### Docker (Optional)
```bash
docker compose up -d
```

---

## 🔧 Configuration

### Backend (`.env`)
```env
# Server
SERVER_HOST=0.0.0.0
SERVER_PORT=3000

# Database
DATABASE_URL=sqlite://data/recapitulate.db

# JWT (CHANGE IN PRODUCTION!)
JWT_SECRET=your-super-secret-key-min-32-chars
JWT_ACCESS_TOKEN_TTL=900        # 15 minutes
JWT_REFRESH_TOKEN_TTL=604800    # 7 days

# Email (for verification/reset)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password
EMAIL_FROM=noreply@recapitate.app

# Frontend URL (for CORS & email links)
FRONTEND_URL=http://localhost:5173
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:3000/api
```

---

## 📁 Project Structure

```
ReCapitulate/
├── 📦 Cargo.toml                 # Rust dependencies & metadata
├── 📦 Cargo.lock
├── 📄 .env.example               # Environment template
├── 📄 README.md                  # This file
├── 📄 LICENSE                    # MIT License
├── 📁 src/                       # Backend source
│   ├── 📄 main.rs                # Entry point, server setup
│   ├── 📁 api/                   # HTTP layer
│   │   ├── 📄 routes.rs          # Route definitions + middleware
│   │   ├── 📄 middleware.rs      # Auth, rate limit, admin
│   │   └── 📁 handlers/          # Request handlers by domain
│   ├── 📁 services/              # Business logic
│   │   ├── 📄 auth_service.rs
│   │   ├── 📄 question_service.rs
│   │   ├── 📄 quiz_service.rs
│   │   ├── 📄 progress_service.rs
│   │   ├── 📄 srs_service.rs
│   │   ├── 📄 achievement_service.rs
│   │   └── 📄 streak_service.rs
│   ├── 📁 db/                    # Data layer
│   │   ├── 📄 pool.rs            # Connection pool
│   │   ├── 📄 migrations/        # SQLx migrations
│   │   └── 📁 repositories/      # Data access (traits + impls)
│   ├── 📁 models/                # Domain models & DTOs
│   └── 📁 utils/                 # Helpers (ULID, validation, etc.)
├── 📁 frontend/                  # React frontend
│   ├── 📦 package.json
│   ├── 📄 vite.config.ts
│   ├── 📄 tailwind.config.js
│   ├── 📄 tsconfig.json
│   ├── 📁 src/
│   │   ├── 📄 main.tsx           # App entry
│   │   ├── 📄 App.tsx            # Routes & providers
│   │   ├── 📁 components/        # Reusable UI components
│   │   │   ├── 📁 ui/            # Radix-based primitives
│   │   │   └── 📁 layout/        # Layout components
│   │   ├── 📁 pages/             # Page components
│   │   ├── 📁 hooks/             # Custom React hooks
│   │   ├── 📁 stores/            # Zustand stores
│   │   ├── 📁 lib/               # API client, utilities
│   │   └── 📁 types/             # TypeScript types
│   └── 📁 public/                # Static assets
└── 📁 .github/                   # GitHub Actions workflows
    └── 📁 workflows/
        ├── 📄 ci.yml             # CI pipeline
        └── 📄 deploy-pages.yml   # GitHub Pages deployment
```

---

## 🗄️ Database Schema

<details>
<summary><strong>Click to expand schema overview</strong></summary>

```mermaid
erDiagram
    USERS ||--o{ USER_QUESTION_ATTEMPTS : makes
    USERS ||--o{ QUIZ_SESSIONS : takes
    USERS ||--o{ USER_QUESTION_SRS : schedules
    USERS ||--o{ USER_PROGRESS : tracks
    USERS ||--o{ BOOKMARKS : saves
    USERS ||--o{ QUESTION_NOTES : annotates
    USERS ||--o{ USER_ACHIEVEMENTS : earns
    USERS ||--o{ USER_STREAKS : maintains
    USERS ||--o{ USER_SETTINGS : configures

    SUBJECTS ||--o{ TOPICS : contains
    SUBJECTS ||--o{ QUESTIONS : categorizes
    SUBJECTS ||--o{ USER_PROGRESS : tracks

    TOPICS ||--o{ QUESTIONS : contains
    TOPICS ||--o{ USER_PROGRESS : tracks

    EXAMS ||--o{ QUESTION_PAPERS : has
    EXAMS ||--o{ QUESTIONS : categorizes
    EXAMS ||--o{ USER_PROGRESS : tracks
    EXAMS ||--o{ QUIZ_SESSIONS : simulates

    QUESTION_PAPERS ||--o{ QUESTIONS : contains

    QUESTIONS ||--o{ QUESTION_OPTIONS : has
    QUESTIONS ||--o{ USER_QUESTION_ATTEMPTS : attempted_in
    QUESTIONS ||--o{ USER_QUESTION_SRS : scheduled_for
    QUESTIONS ||--o{ BOOKMARKS : bookmarked_in
    QUESTIONS ||--o{ QUESTION_NOTES : annotated_in

    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : earned_by
```

**Key Tables:**
- `users` — Accounts, roles, email verification
- `subjects`, `topics`, `exams`, `question_papers` — Content hierarchy
- `questions`, `question_options` — Question bank with rich metadata
- `user_question_attempts` — Every answer recorded
- `quiz_sessions` — Practice & mock test sessions
- `user_question_srs` — SM-2 spaced repetition state
- `user_progress` — Aggregated mastery per subject/topic/exam
- `achievements`, `user_achievements` — Gamification
- `user_streaks` — Daily activity tracking
- `bookmarks`, `question_notes` — Personal study tools
- `user_settings` — Preferences (theme, notifications, etc.)
</details>

---

## 🔌 API Reference

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new account |
| POST | `/api/auth/login` | ❌ | Login, get tokens |
| POST | `/api/auth/verify-email` | ❌ | Verify email with token |
| POST | `/api/auth/forgot-password` | ❌ | Request password reset |
| POST | `/api/auth/reset-password` | ❌ | Reset password with token |
| GET | `/api/auth/me` | ✅ | Get current user profile |
| PUT | `/api/auth/me` | ✅ | Update profile |
| PUT | `/api/auth/change-password` | ✅ | Change password |

### Content (Public Read)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/subjects` | Optional | List all subjects |
| GET | `/api/subjects/:id` | Optional | Get subject details |
| GET | `/api/subjects/:subject_id/topics` | Optional | List topics in subject |
| GET | `/api/topics/:id` | Optional | Get topic details |
| GET | `/api/exams` | Optional | List exams |
| GET | `/api/exams/:id` | Optional | Get exam details |
| GET | `/api/exams/:exam_id/papers` | Optional | List question papers |
| GET | `/api/papers/:id` | Optional | Get paper with questions |
| GET | `/api/questions` | Optional | Filtered question list |
| GET | `/api/questions/random` | Optional | Random questions for practice |
| GET | `/api/questions/:id` | Optional | Get question with options |
| GET | `/api/streaks/leaderboard` | Optional | Global streak leaderboard |

### Protected (Require Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/subjects` | Create subject (Admin) |
| PUT/DELETE | `/api/subjects/:id` | Update/delete subject (Admin) |
| POST | `/api/questions` | Create question (Admin) |
| PUT/DELETE | `/api/questions/:id` | Update/delete question (Admin) |
| POST | `/api/quiz/start` | Start new quiz session |
| GET | `/api/quiz/:id` | Get session state |
| POST | `/api/quiz/:id/answer` | Submit answer |
| POST | `/api/quiz/:id/complete` | Complete session |
| GET | `/api/quiz/history` | User's quiz history |
| GET | `/api/progress/subjects` | Subject mastery progress |
| GET | `/api/progress/exams` | Exam readiness progress |
| GET | `/api/srs/due` | Questions due for review |
| POST | `/api/srs/review` | Submit SRS review (quality 0-5) |
| GET | `/api/srs/stats` | SRS statistics |
| GET | `/api/achievements` | User's achievements |
| GET | `/api/streaks/me` | Current streak info |
| GET/POST/DELETE | `/api/bookmarks` | Manage bookmarks |
| GET/POST/PUT/DELETE | `/api/questions/:id/notes` | Manage notes |

---

## 🧪 Testing

```bash
# Backend tests
cargo test                    # All tests
cargo test --lib              # Unit tests only
cargo test --test integration # Integration tests

# Frontend tests
cd frontend
npm run test                  # Vitest unit tests
npm run test:e2e              # Playwright E2E tests

# Coverage (backend)
cargo llvm-cov --html         # HTML report
cargo llvm-cov --fail-under-lines 80  # Enforce 80%
```

---

## 🚢 Deployment

### GitHub Pages (Frontend)
The frontend is automatically deployed to GitHub Pages on push to `main`:

1. **Enable Pages** in repository Settings → Pages → Source: "GitHub Actions"
2. **Workflow** `.github/workflows/deploy-pages.yml` builds & deploys `frontend/dist`
3. **Live at** `https://Aritra-01.github.io/ReCapitulate/`

### Backend Deployment Options
| Platform | Notes |
|----------|-------|
| **Railway/Render/Fly.io** | Native Rust support, SQLite works out of box |
| **Docker** | `docker build -t recapitate .` |
| **VPS** | systemd service + nginx reverse proxy |
| **Serverless** | AWS Lambda (with custom runtime) |

**Production Checklist:**
- [ ] Strong `JWT_SECRET` (64+ random chars)
- [ ] PostgreSQL instead of SQLite for concurrent writes
- [ ] HTTPS/TLS certificates
- [ ] Rate limiting with Redis backend
- [ ] Email service (SendGrid, Postmark, etc.)
- [ ] Monitoring (Sentry, Datadog, etc.)
- [ ] Database backups

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Workflow
1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feat/amazing-feature`)
3. **Write tests** first (TDD)
4. **Implement** your feature
5. **Run checks**: `cargo fmt && cargo clippy && cargo test && cd frontend && npm run lint && npm run build`
6. **Commit** with conventional messages (`feat: add amazing feature`)
7. **Push** and open a Pull Request

### Code Standards
- **Rust**: `cargo fmt`, `cargo clippy -D warnings`
- **TypeScript**: ESLint + Prettier, strict mode
- **Commits**: Conventional Commits (`feat:`, `fix:`, `refactor:`, etc.)
- **Coverage**: Minimum 80% for new code

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for more information.

---

## 🙏 Acknowledgments

- **[recallab.com](https://recallab.com)** — Inspiration for the PYQ + SRS concept
- **[SM-2 Algorithm](https://www.supermemo.com/en/archives1990-2015/english/ol/sm2)** — SuperMemo's spaced repetition
- **[Axum](https://github.com/tokio-rs/axum)** — Ergonomic Rust web framework
- **[TanStack Query](https://tanstack.com/query)** — Server state management done right
- **[Radix UI](https://www.radix-ui.com/)** — Accessible component primitives
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first CSS framework

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/Aritra-01/ReCapitulate/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Aritra-01/ReCapitulate/discussions)
- **Security**: Email security@recapitate.app (PGP key in [SECURITY.md](SECURITY.md))

---

<div align="center">

**Made with ❤️ for learners everywhere**

[⭐ Star this repo](https://github.com/Aritra-01/ReCapitulate) • [🐛 Report Bug](https://github.com/Aritra-01/ReCapitulate/issues/new?template=bug_report.md) • [💡 Request Feature](https://github.com/Aritra-01/ReCapitulate/issues/new?template=feature_request.md)

</div>