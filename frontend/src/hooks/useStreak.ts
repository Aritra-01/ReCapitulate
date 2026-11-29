import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type { Streak } from "@/lib/types";

export function useStreak() {
  return useQuery({
    queryKey: ["streak"],
    queryFn: async () => {
      const response = await api.get<Streak>("/streak");
      return response.data;
    },
  });
}

export function useStreakFreeze() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const response = await api.post("/streak/freeze");
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["streak"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useStreakHistory(days: number = 30) {
  return useQuery({
    queryKey: ["streak", "history", days],
    queryFn: async () => {
      const response = await api.get(`/streak/history`, { params: { days } });
      return response.data;
    },
  });
}
