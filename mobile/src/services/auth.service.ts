import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { useAuthStore } from '@/stores/authStore';
import { ApiResponse } from '@/types/api';
import { LoginRequest, RegisterRequest, AuthResponse, User } from '@/types/auth';

export const authService = {
  async login(data: LoginRequest) {
    return api.post<ApiResponse<AuthResponse>>(ENDPOINTS.AUTH.LOGIN, data);
  },

  async register(data: RegisterRequest) {
    return api.post<ApiResponse<AuthResponse>>(ENDPOINTS.AUTH.REGISTER, data);
  },

  async refreshToken(refreshToken: string) {
    return api.post<ApiResponse<AuthResponse>>(ENDPOINTS.AUTH.REFRESH, { refreshToken });
  },

  async getProfile() {
    return api.get<ApiResponse<User>>('/clients/me');
  },
};
