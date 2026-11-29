export interface User {
  id: string;
  email: string;
  name: string;
  full_name?: string;
  username?: string;
  avatar_url?: string;
  role: "user" | "admin" | "moderator";
  is_verified: boolean;
  email_verified: boolean;
  created_at: string;
  updated_at: string;
  stats?: {
    total_quizzes: number;
    total_questions: number;
    accuracy: number;
    average_score: number;
    streak_days: number;
    current_streak: number;
    longest_streak: number;
    total_study_time: number;
    total_xp: number;
    level: number;
    achievements_unlocked: number;
    srs_cards_mastered: number;
  };
  recent_activity?: Array<{
    type: string;
    description: string;
    date: string;
    xp_earned?: number;
  }>;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface LoginRequest {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface Subject {
  id: string;
  exam_id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  topic_count?: number;
  question_count?: number;
}

export interface Topic {
  id: string;
  subject_id: string;
  name: string;
  slug: string;
  description?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  question_count?: number;
}

export interface Exam {
  id: string;
  name: string;
  slug: string;
  full_name?: string;
  description?: string;
  exam_type:
    "entrance" | "competitive" | "university" | "certification" | "other";
  duration_minutes?: number;
  total_marks?: number;
  negative_marking: boolean;
  negative_marking_ratio?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  paper_count?: number;
  question_count?: number;
  subjects?: Subject[];
}

export interface QuestionPaper {
  id: string;
  exam_id: string;
  year: number;
  session?: string;
  paper_code?: string;
  title?: string;
  description?: string;
  total_questions: number;
  total_marks?: number;
  duration_minutes?: number;
  pdf_url?: string;
  solution_url?: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  exam?: Exam;
  subject_breakdown?: Array<{
    subject_id: string;
    subject_name: string;
    question_count: number;
    total_marks?: number;
    duration_minutes?: number;
    topic_breakdown?: Array<{
      topic_id: string;
      topic_name: string;
      question_count: number;
    }>;
    display_order?: number;
  }>;
  negative_marking?: boolean;
  negative_marking_ratio?: number;
  instructions?: string;
  question_type_breakdown?: {
    mcq?: number;
    msq?: number;
    numerical?: number;
    true_false?: number;
  };
  difficulty_breakdown?: {
    easy?: number;
    medium?: number;
    hard?: number;
  };
  questions?: Question[];
}

export interface QuestionOption {
  id: string;
  question_id: string;
  option_text: string;
  is_correct: boolean;
  display_order: number;
}

export interface Question {
  id: string;
  exam_id: string;
  subject_id: string;
  topic_id?: string;
  question_paper_id?: string;
  question_text: string;
  question_type: "mcq" | "msq" | "numerical" | "descriptive";
  difficulty: "easy" | "medium" | "hard";
  explanation?: string;
  marks: number;
  negative_marks?: number;
  tags?: string[];
  source?: string;
  created_at: string;
  updated_at: string;
  options?: QuestionOption[];
  subject?: Subject;
  topic?: Topic;
  question_paper?: QuestionPaper;
}

export interface QuizSession {
  id: string;
  user_id: string;
  exam_id?: string;
  subject_id?: string;
  topic_id?: string;
  question_paper_id?: string;
  mode: "practice" | "mock" | "previous_year" | "topic_wise" | "random";
  total_questions: number;
  attempted_questions: number;
  correct_answers: number;
  incorrect_answers: number;
  skipped_questions: number;
  score: number;
  percentage: number;
  time_taken_seconds: number;
  started_at: string;
  completed_at?: string;
  is_completed: boolean;
  settings?: QuizSettings;
}

export interface QuizSettings {
  question_count?: number;
  time_limit_minutes?: number;
  shuffle_questions?: boolean;
  shuffle_options?: boolean;
  show_explanation?: boolean;
  allow_review?: boolean;
  difficulty?: "easy" | "medium" | "hard" | "mixed";
}

export interface QuizQuestion {
  question: Question;
  user_answer?: string | string[];
  is_correct?: boolean;
  is_attempted: boolean;
  is_bookmarked: boolean;
  time_spent_seconds: number;
}

export interface QuizResult {
  session: QuizSession;
  questions: QuizQuestion[];
  subject_breakdown?: Array<{
    subject_id: string;
    subject_name: string;
    total: number;
    correct: number;
    incorrect: number;
    skipped: number;
    percentage: number;
  }>;
  topic_breakdown?: Array<{
    topic_id: string;
    topic_name: string;
    total: number;
    correct: number;
    incorrect: number;
    skipped: number;
    percentage: number;
  }>;
}

export interface Attempt {
  id: string;
  user_id: string;
  question_id: string;
  quiz_session_id?: string;
  selected_option_ids: string[];
  is_correct: boolean;
  time_spent_seconds: number;
  created_at: string;
  question?: Question;
}

export interface SRSItem {
  id: string;
  user_id: string;
  question_id: string;
  ease_factor: number;
  interval_days: number;
  repetitions: number;
  next_review_at: string;
  last_reviewed_at?: string;
  quality_ratings: number[];
  question?: Question;
}

export interface SRSReview {
  item: SRSItem;
  quality: 0 | 1 | 2 | 3 | 4 | 5;
}

export interface ProgressStats {
  total_questions: number;
  attempted_questions: number;
  correct_answers: number;
  incorrect_answers: number;
  accuracy: number;
  total_time_seconds: number;
  streak_days: number;
  current_streak: number;
  longest_streak: number;
  subjects: Array<{
    subject_id: string;
    subject_name: string;
    total: number;
    attempted: number;
    correct: number;
    accuracy: number;
  }>;
  topics: Array<{
    topic_id: string;
    topic_name: string;
    total: number;
    attempted: number;
    correct: number;
    accuracy: number;
  }>;
  daily_activity: Array<{
    date: string;
    questions_attempted: number;
    correct: number;
    time_seconds: number;
  }>;
}

export interface Bookmark {
  id: string;
  user_id: string;
  question_id?: string;
  question_paper_id?: string;
  note?: string;
  tags?: string[];
  created_at: string;
  question?: Question;
  question_paper?: QuestionPaper;
}

export interface Note {
  id: string;
  user_id: string;
  question_id?: string;
  title?: string;
  content: string;
  subject_id?: string;
  subject?: { id: string; name: string } | null;
  tags?: string[];
  is_private: boolean;
  created_at: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  code: string;
  name: string;
  description: string;
  icon: string;
  category: "streak" | "accuracy" | "volume" | "speed" | "mastery" | "special";
  criteria?: Record<string, unknown>;
  points: number;
  is_secret: boolean;
  created_at: string;
  is_earned?: boolean;
  rarity?: "common" | "rare" | "epic" | "legendary";
  xp_reward?: number;
  current_progress?: number;
  requirement_value?: number;
  earned_at?: string;
  claimed_at?: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  earned_at: string;
  achievement?: Achievement;
}

export interface Streak {
  id: string;
  user_id: string;
  current_streak: number;
  longest_streak: number;
  last_activity_date?: string;
  streak_start_date: string;
  freeze_count: number;
  max_freezes: number;
  updated_at: string;
}

export interface Settings {
  id: string;
  user_id: string;
  theme: "light" | "dark" | "system";
  language: string;
  timezone: string;
  email_notifications: boolean;
  push_notifications: boolean;
  daily_reminder: boolean;
  reminder_time: string;
  auto_save: boolean;
  show_explanations: boolean;
  sound_effects: boolean;
  reduced_motion: boolean;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface ApiError {
  error: string;
  message?: string;
  status_code: number;
}

export interface CreateExamRequest {
  name: string;
  slug: string;
  full_name?: string;
  description?: string;
  exam_type:
    "entrance" | "competitive" | "university" | "certification" | "other";
  duration_minutes?: number;
  total_marks?: number;
  negative_marking: boolean;
  negative_marking_ratio?: number;
}

export interface UpdateExamRequest {
  name?: string;
  full_name?: string;
  description?: string;
  exam_type?:
    "entrance" | "competitive" | "university" | "certification" | "other";
  duration_minutes?: number;
  total_marks?: number;
  negative_marking?: boolean;
  negative_marking_ratio?: number;
  is_active?: boolean;
}

export interface CreateSubjectRequest {
  exam_id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  display_order?: number;
}

export interface UpdateSubjectRequest {
  name?: string;
  description?: string;
  icon?: string;
  color?: string;
  display_order?: number;
  is_active?: boolean;
}

export interface CreateTopicRequest {
  subject_id: string;
  name: string;
  slug: string;
  description?: string;
  display_order?: number;
}

export interface UpdateTopicRequest {
  name?: string;
  description?: string;
  display_order?: number;
  is_active?: boolean;
}

export interface CreateQuestionRequest {
  exam_id: string;
  subject_id: string;
  topic_id?: string;
  question_paper_id?: string;
  question_text: string;
  question_type: "mcq" | "msq" | "numerical" | "descriptive";
  difficulty: "easy" | "medium" | "hard";
  explanation?: string;
  marks?: number;
  negative_marks?: number;
  tags?: string[];
  source?: string;
  options?: Array<{
    option_text: string;
    is_correct: boolean;
    display_order: number;
  }>;
}

export interface UpdateQuestionRequest {
  question_text?: string;
  question_type?: "mcq" | "msq" | "numerical" | "descriptive";
  difficulty?: "easy" | "medium" | "hard";
  explanation?: string;
  marks?: number;
  negative_marks?: number;
  tags?: string[];
  source?: string;
}

export interface CreateBookmarkRequest {
  question_id: string;
  note?: string;
  tags?: string[];
}

export interface UpdateBookmarkRequest {
  note?: string;
  tags?: string[];
}

export interface CreateNoteRequest {
  question_id?: string;
  title?: string;
  content: string;
  subject_id?: string;
  tags?: string[];
  is_private?: boolean;
}

export interface UpdateNoteRequest {
  title?: string;
  content?: string;
  subject_id?: string;
  tags?: string[];
  is_private?: boolean;
}

export interface CreateQuestionPaperRequest {
  exam_id: string;
  year: number;
  session?: string;
  paper_code?: string;
  title?: string;
  description?: string;
  total_questions: number;
  total_marks?: number;
  duration_minutes?: number;
  pdf_url?: string;
  solution_url?: string;
}

export interface UpdateQuestionPaperRequest {
  year?: number;
  session?: string;
  paper_code?: string;
  title?: string;
  description?: string;
  total_questions?: number;
  total_marks?: number;
  duration_minutes?: number;
  pdf_url?: string;
  solution_url?: string;
  is_published?: boolean;
}

export interface StartQuizRequest {
  exam_id?: string;
  subject_id?: string;
  topic_id?: string;
  question_paper_id?: string;
  mode: "practice" | "mock" | "previous_year" | "topic_wise" | "random";
  question_count?: number;
  time_limit_minutes?: number;
  difficulty?: "easy" | "medium" | "hard" | "mixed";
  shuffle_questions?: boolean;
  shuffle_options?: boolean;
  show_explanation?: boolean;
  allow_review?: boolean;
}

export interface SubmitQuizRequest {
  session_id: string;
  answers: Array<{
    question_id: string;
    answer: string | string[];
    time_spent_seconds: number;
  }>;
  force_submit?: boolean;
}

export interface UpdateSettingsRequest {
  theme?: "light" | "dark" | "system";
  language?: string;
  timezone?: string;
  email_notifications?: boolean;
  push_notifications?: boolean;
  daily_reminder?: boolean;
  reminder_time?: string;
  auto_save?: boolean;
  show_explanations?: boolean;
  sound_effects?: boolean;
  reduced_motion?: boolean;
  default_mode?:
    "practice" | "mock" | "previous_year" | "topic_wise" | "random";
  default_question_count?: number;
  show_timer?: boolean;
  auto_advance?: boolean;
  shuffle_questions?: boolean;
  shuffle_options?: boolean;
  compact_mode?: boolean;
  animations?: boolean;
  auto_sync?: boolean;
  data_retention_days?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  meta?: {
    total: number;
    page: number;
    limit: number;
  };
}

export type Difficulty = "easy" | "medium" | "hard";
export type QuestionType = "mcq" | "msq" | "numerical" | "descriptive";
export type QuizMode =
  "practice" | "mock" | "previous_year" | "topic_wise" | "random";
export type Theme = "light" | "dark" | "system";
