import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  Bookmark,
  CreateBookmarkRequest,
  UpdateBookmarkRequest,
  PaginatedResponse,
} from "@/lib/types";

export function useBookmarks(params?: {
  page?: number;
  limit?: number;
  tags?: string[];
}) {
  return useQuery({
    queryKey: ["bookmarks", params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Bookmark>>(
        "/bookmarks",
        { params },
      );
      return response.data;
    },
  });
}

export function useBookmark(id: string) {
  return useQuery({
    queryKey: ["bookmark", id],
    queryFn: async () => {
      const response = await api.get<Bookmark>(`/bookmarks/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useCreateBookmark() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateBookmarkRequest) => {
      const response = await api.post<Bookmark>("/bookmarks", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useUpdateBookmark() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateBookmarkRequest;
    }) => {
      const response = await api.put<Bookmark>(`/bookmarks/${id}`, data);
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
      queryClient.invalidateQueries({ queryKey: ["bookmark", id] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useDeleteBookmark() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/bookmarks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useToggleBookmark() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (questionId: string) => {
      const response = await api.post<Bookmark>("/bookmarks/toggle", {
        question_id: questionId,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
