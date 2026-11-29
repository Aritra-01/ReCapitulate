import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  Note,
  CreateNoteRequest,
  UpdateNoteRequest,
  PaginatedResponse,
} from "@/lib/types";

export function useNotes(
  questionId?: string,
  params?: { page?: number; limit?: number },
) {
  return useQuery({
    queryKey: ["notes", questionId, params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Note>>("/notes", {
        params: { question_id: questionId, ...params },
      });
      return response.data;
    },
    enabled: !!questionId,
  });
}

export function useNote(id: string) {
  return useQuery({
    queryKey: ["note", id],
    queryFn: async () => {
      const response = await api.get<Note>(`/notes/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateNoteRequest) => {
      const response = await api.post<Note>("/notes", data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["notes", variables.question_id],
      });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useUpdateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateNoteRequest;
    }) => {
      const response = await api.put<Note>(`/notes/${id}`, data);
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["note", id] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/notes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
