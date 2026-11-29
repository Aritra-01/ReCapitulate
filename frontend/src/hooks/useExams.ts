import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  Exam,
  CreateExamRequest,
  UpdateExamRequest,
  PaginatedResponse,
} from "@/lib/types";

export function useExams(params?: {
  include_stats?: boolean;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["exams", params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Exam>>("/exams", {
        params,
      });
      return response.data;
    },
  });
}

export function useExam(id: string, params?: { include_stats?: boolean }) {
  return useQuery({
    queryKey: ["exam", id, params],
    queryFn: async () => {
      const response = await api.get<Exam>(`/exams/${id}`, { params });
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreateExam() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateExamRequest) => {
      const response = await api.post<Exam>("/exams", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useUpdateExam() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateExamRequest;
    }) => {
      const response = await api.put<Exam>(`/exams/${id}`, data);
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["exams"] });
      queryClient.invalidateQueries({ queryKey: ["exam", id] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useDeleteExam() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/exams/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
