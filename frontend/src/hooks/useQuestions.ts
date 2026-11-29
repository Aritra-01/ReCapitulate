import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  Question,
  CreateQuestionRequest,
  UpdateQuestionRequest,
  PaginatedResponse,
} from "@/lib/types";

export function useQuestions(params?: {
  exam_id?: string;
  subject_id?: string;
  topic_id?: string;
  question_paper_id?: string;
  difficulty?: string;
  question_type?: string;
  page?: number;
  limit?: number;
  search?: string;
}) {
  return useQuery({
    queryKey: ["questions", params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Question>>(
        "/questions",
        { params },
      );
      return response.data;
    },
  });
}

export function useQuestion(id: string) {
  return useQuery({
    queryKey: ["question", id],
    queryFn: async () => {
      const response = await api.get<Question>(`/questions/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateQuestionRequest) => {
      const response = await api.post<Question>("/questions", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useUpdateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateQuestionRequest;
    }) => {
      const response = await api.put<Question>(`/questions/${id}`, data);
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
      queryClient.invalidateQueries({ queryKey: ["question", id] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/questions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useBulkCreateQuestions() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { questions: CreateQuestionRequest[] }) => {
      const response = await api.post("/questions/bulk", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
