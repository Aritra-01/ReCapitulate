import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  QuestionPaper,
  CreateQuestionPaperRequest,
  UpdateQuestionPaperRequest,
  PaginatedResponse,
} from "@/lib/types";

export function useQuestionPapers(
  examId: string,
  params?: { include_details?: boolean; page?: number; limit?: number },
) {
  return useQuery({
    queryKey: ["question-papers", examId, params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<QuestionPaper>>(
        `/exams/${examId}/papers`,
        { params },
      );
      return response.data;
    },
    enabled: !!examId,
  });
}

export function useQuestionPaper(
  id: string,
  params?: { include_details?: boolean },
) {
  return useQuery({
    queryKey: ["question-paper", id, params],
    queryFn: async () => {
      const response = await api.get<QuestionPaper>(`/question-papers/${id}`, {
        params,
      });
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreateQuestionPaper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      examId,
      data,
    }: {
      examId: string;
      data: CreateQuestionPaperRequest;
    }) => {
      const response = await api.post<QuestionPaper>(
        `/exams/${examId}/papers`,
        data,
      );
      return response.data;
    },
    onSuccess: (_, { examId }) => {
      queryClient.invalidateQueries({ queryKey: ["question-papers", examId] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useUpdateQuestionPaper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateQuestionPaperRequest;
    }) => {
      const response = await api.put<QuestionPaper>(
        `/question-papers/${id}`,
        data,
      );
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["question-papers"] });
      queryClient.invalidateQueries({ queryKey: ["question-paper", id] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useDeleteQuestionPaper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/question-papers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["question-papers"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
