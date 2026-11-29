import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  Achievement,
  UserAchievement,
  PaginatedResponse,
} from "@/lib/types";

export function useAchievements(params?: {
  category?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["achievements", params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<Achievement>>(
        "/achievements",
        { params },
      );
      return response.data;
    },
  });
}

export function useUserAchievements(params?: {
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["user-achievements", params],
    queryFn: async () => {
      const response = await api.get<PaginatedResponse<UserAchievement>>(
        "/achievements/user",
        { params },
      );
      return response.data;
    },
  });
}

export function useAchievement(id: string) {
  return useQuery({
    queryKey: ["achievement", id],
    queryFn: async () => {
      const response = await api.get<Achievement>(`/achievements/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useClaimAchievement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (achievementId: string) => {
      const response = await api.post<UserAchievement>(
        `/achievements/${achievementId}/claim`,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-achievements"] });
      queryClient.invalidateQueries({ queryKey: ["achievements"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
