import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  QuizSession,
  QuizResult,
  StartQuizRequest,
  SubmitQuizRequest,
  PaginatedResponse,
} from "@/lib/types";

export function useQuizSessions(params?: {
  page?: number;
  limit?: number;
  mode?: string;
  exam_id?: string;
}) {
  return useQuery({
    queryKey: ["quiz-sessions", params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<QuizSession>>(
        "/quiz/sessions",
        { params },
      );
      return response.data;
    },
  });
}

export function useQuizSession(id: string) {
  return useQuery({
    queryKey: ["quiz-session", id],
    queryFn: async () => {
      const response = await api.get<QuizSession>(`/quiz/sessions/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useQuizResult(id: string) {
  return useQuery({
    queryKey: ["quiz-result", id],
    queryFn: async () => {
      const response = await api.get<QuizResult>(`/quiz/sessions/${id}/result`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useStartQuiz() {
  return useMutation({
    mutationFn: async (data: StartQuizRequest) => {
      const response = await api.post<QuizSession>("/quiz/start", data);
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useSubmitQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: SubmitQuizRequest;
    }) => {
      const response = await api.post<QuizResult>(
        `/quiz/sessions/${id}/submit`,
        data,
      );
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["quiz-session", id] });
      queryClient.invalidateQueries({ queryKey: ["quiz-result", id] });
      queryClient.invalidateQueries({ queryKey: ["quiz-sessions"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useAbandonQuiz() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.post(`/quiz/sessions/${id}/abandon`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["quiz-session", id] });
      queryClient.invalidateQueries({ queryKey: ["quiz-sessions"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useQuizQuestions(sessionId: string) {
  return useQuery({
    queryKey: ["quiz-questions", sessionId],
    queryFn: async () => {
      const response = await api.get(`/quiz/sessions/${sessionId}/questions`);
      return response.data;
    },
    enabled: !!sessionId,
  });
}

export function useQuizAnswer() {
  return useMutation({
    mutationFn: async ({
      sessionId,
      questionId,
      answer,
      timeSpent,
    }: {
      sessionId: string;
      questionId: string;
      answer: string | string[];
      timeSpent: number;
    }) => {
      const response = await api.post(`/quiz/sessions/${sessionId}/answer`, {
        question_id: questionId,
        answer,
        time_spent_seconds: timeSpent,
      });
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useQuizBookmark() {
  return useMutation({
    mutationFn: async ({
      sessionId,
      questionId,
    }: {
      sessionId: string;
      questionId: string;
    }) => {
      const response = await api.post(`/quiz/sessions/${sessionId}/bookmark`, {
        question_id: questionId,
      });
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useQuizPause(sessionId: string) {
  return useMutation({
    mutationFn: async () => {
      const response = await api.post(`/quiz/sessions/${sessionId}/pause`);
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useQuizResume(sessionId: string) {
  return useMutation({
    mutationFn: async () => {
      const response = await api.post(`/quiz/sessions/${sessionId}/resume`);
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
