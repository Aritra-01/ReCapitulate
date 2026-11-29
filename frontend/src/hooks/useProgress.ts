import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  ProgressStats,
  SRSItem,
  SRSReview,
  PaginatedResponse,
} from "@/lib/types";

export function useProgressStats() {
  return useQuery({
    queryKey: ["progress", "stats"],
    queryFn: async () => {
      const response = await api.get<ProgressStats>("/progress/stats");
      return response.data;
    },
  });
}

export function useSubjectProgress(subjectId: string) {
  return useQuery({
    queryKey: ["progress", "subject", subjectId],
    queryFn: async () => {
      const response = await api.get(`/progress/subjects/${subjectId}`);
      return response.data;
    },
    enabled: !!subjectId,
  });
}

export function useTopicProgress(topicId: string) {
  return useQuery({
    queryKey: ["progress", "topic", topicId],
    queryFn: async () => {
      const response = await api.get(`/progress/topics/${topicId}`);
      return response.data;
    },
    enabled: !!topicId,
  });
}

export function useDailyActivity(days: number = 30) {
  return useQuery({
    queryKey: ["progress", "daily", days],
    queryFn: async () => {
      const response = await api.get(`/progress/daily`, { params: { days } });
      return response.data;
    },
  });
}

export function useSRSItems(params?: {
  due_only?: boolean;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["srs", "items", params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<SRSItem>>("/srs/items", {
        params,
      });
      return response.data;
    },
  });
}

export function useSRSItem(id: string) {
  return useQuery({
    queryKey: ["srs", "item", id],
    queryFn: async () => {
      const response = await api.get<SRSItem>(`/srs/items/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useSRSReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: SRSReview) => {
      const response = await api.post("/srs/review", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["srs", "items"] });
      queryClient.invalidateQueries({ queryKey: ["progress", "stats"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useSRSDueCount() {
  return useQuery({
    queryKey: ["srs", "due-count"],
    queryFn: async () => {
      const response = await api.get<{ count: number }>("/srs/due-count");
      return response.data;
    },
    refetchInterval: 1000 * 60 * 5,
  });
}

export function useProgress(params?: { time_range?: string }) {
  return useQuery({
    queryKey: ["progress", "stats", params],
    queryFn: async () => {
      const response = await api.get<ProgressStats>("/progress/stats", {
        params,
      });
      return response.data;
    },
  });
}
