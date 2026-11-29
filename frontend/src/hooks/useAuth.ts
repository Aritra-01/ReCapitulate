import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, handleApiError } from "@/lib/api";
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User,
} from "@/lib/types";
import { useAuthStore } from "@/stores/authStore";

export function useLogin() {
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await api.post<AuthResponse>("/auth/login", data);
      return response.data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.tokens);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const response = await api.post<AuthResponse>("/auth/register", data);
      return response.data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.tokens);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const logout = useAuthStore((s) => s.logout);

  return useMutation({
    mutationFn: async () => {
      await api.post("/auth/logout");
    },
    onSuccess: () => {
      logout();
      queryClient.clear();
    },
    onError: () => {
      logout();
      queryClient.clear();
    },
  });
}

export function useRefreshToken() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const user = useAuthStore((s) => s.user);

  return useMutation({
    mutationFn: async () => {
      const refreshToken = localStorage.getItem("refresh_token");
      if (!refreshToken) throw new Error("No refresh token");
      const response = await api.post("/auth/refresh", {
        refresh_token: refreshToken,
      });
      return response.data;
    },
    onSuccess: (data) => {
      if (user) {
        setAuth(user, data.tokens);
      }
    },
  });
}

export function useUser() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const response = await api.get<User>("/auth/me");
      return response.data;
    },
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 10,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const updateUser = useAuthStore((s) => s.updateUser);

  return useMutation({
    mutationFn: async (data: Partial<User>) => {
      const response = await api.put<User>("/auth/profile", data);
      return response.data;
    },
    onSuccess: (data) => {
      updateUser(data);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: async (data: {
      current_password: string;
      new_password: string;
    }) => {
      const response = await api.post("/auth/change-password", data);
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: async (email: string) => {
      const response = await api.post("/auth/forgot-password", { email });
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: async (data: { token: string; password: string }) => {
      const response = await api.post("/auth/reset-password", data);
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useVerifyEmail() {
  return useMutation({
    mutationFn: async (token: string) => {
      const response = await api.post("/auth/verify-email", { token });
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useProfile() {
  const queryClient = useQueryClient();
  const updateUser = useAuthStore((s) => s.updateUser);

  return useMutation({
    mutationFn: async (data: Partial<User>) => {
      const response = await api.put<User>("/auth/profile", data);
      return response.data;
    },
    onSuccess: (data) => {
      updateUser(data);
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useDeleteAccount() {
  const queryClient = useQueryClient();
  const logout = useAuthStore((s) => s.logout);

  return useMutation({
    mutationFn: async () => {
      await api.delete("/auth/account");
    },
    onSuccess: () => {
      logout();
      queryClient.clear();
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}

export function useResendVerification() {
  return useMutation({
    mutationFn: async () => {
      const response = await api.post("/auth/resend-verification");
      return response.data;
    },
    onError: (error) => {
      throw new Error(handleApiError(error));
    },
  });
}
