import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  Subject,
  CreateSubjectRequest,
  UpdateSubjectRequest,
  PaginatedResponse,
} from "@/lib/types";

export function useSubjects(
  examId?: string,
  params?: { page?: number; limit?: number },
) {
  return useQuery({
    queryKey: ["subjects", examId, params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Subject>>("/subjects", {
        params: { exam_id: examId, ...params },
      });
      return response.data;
    },
    enabled: !!examId,
  });
}

export function useSubject(id: string) {
  return useQuery({
    queryKey: ["subject", id],
    queryFn: async () => {
      const response = await api.get<Subject>(`/subjects/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreateSubject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateSubjectRequest) => {
      const response = await api.post<Subject>("/subjects", data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["subjects", variables.exam_id],
      });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useUpdateSubject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateSubjectRequest;
    }) => {
      const response = await api.put<Subject>(`/subjects/${id}`, data);
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
      queryClient.invalidateQueries({ queryKey: ["subject", id] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useDeleteSubject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/subjects/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subjects"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
