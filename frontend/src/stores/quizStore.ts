import { create } from "zustand";
import type { QuizQuestion, QuizSettings, QuizSession } from "@/lib/types";

interface QuizState {
  currentSession: QuizSession | null;
  questions: QuizQuestion[];
  currentIndex: number;
  settings: QuizSettings;
  isActive: boolean;
  isPaused: boolean;
  timeRemaining: number;
  startTime: number;
  pausedTime: number;

  setSession: (session: QuizSession) => void;
  setQuestions: (questions: QuizQuestion[]) => void;
  setCurrentIndex: (index: number) => void;
  setSettings: (settings: QuizSettings) => void;
  setIsActive: (active: boolean) => void;
  setIsPaused: (paused: boolean) => void;
  setTimeRemaining: (time: number) => void;
  updateAnswer: (
    questionId: string,
    answer: string | string[],
    isCorrect: boolean,
    timeSpent: number,
  ) => void;
  toggleBookmark: (questionId: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  reset: () => void;
}

const initialSettings: QuizSettings = {
  question_count: 20,
  time_limit_minutes: 60,
  shuffle_questions: true,
  shuffle_options: true,
  show_explanation: true,
  allow_review: true,
  difficulty: "mixed",
};

export const useQuizStore = create<QuizState>((set) => ({
  currentSession: null,
  questions: [],
  currentIndex: 0,
  settings: initialSettings,
  isActive: false,
  isPaused: false,
  timeRemaining: 0,
  startTime: 0,
  pausedTime: 0,

  setSession: (session) => set({ currentSession: session }),

  setQuestions: (questions) => set({ questions, currentIndex: 0 }),

  setCurrentIndex: (index) =>
    set((state) => ({
      currentIndex: Math.max(0, Math.min(index, state.questions.length - 1)),
    })),

  setSettings: (settings) => set({ settings }),

  setIsActive: (isActive) =>
    set((state) => ({
      isActive,
      startTime: isActive ? Date.now() : state.startTime,
    })),

  setIsPaused: (isPaused) =>
    set((state) => ({
      isPaused,
      pausedTime: isPaused ? Date.now() : state.pausedTime,
    })),

  setTimeRemaining: (timeRemaining) => set({ timeRemaining }),

  updateAnswer: (questionId, answer, isCorrect, timeSpent) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.question.id === questionId
          ? {
              ...q,
              user_answer: answer,
              is_correct: isCorrect,
              is_attempted: true,
              time_spent_seconds: timeSpent,
            }
          : q,
      ),
    })),

  toggleBookmark: (questionId) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.question.id === questionId
          ? { ...q, is_bookmarked: !q.is_bookmarked }
          : q,
      ),
    })),

  nextQuestion: () =>
    set((state) => ({
      currentIndex: Math.min(
        state.currentIndex + 1,
        state.questions.length - 1,
      ),
    })),

  prevQuestion: () =>
    set((state) => ({
      currentIndex: Math.max(state.currentIndex - 1, 0),
    })),

  reset: () =>
    set({
      currentSession: null,
      questions: [],
      currentIndex: 0,
      isActive: false,
      isPaused: false,
      timeRemaining: 0,
      startTime: 0,
      pausedTime: 0,
    }),
}));
