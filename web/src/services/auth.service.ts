import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type { ApiResponse, AuthResponse, LoginRequest, RegisterRequest, User } from '@/types'

export const authService = {
  async login(data: LoginRequest) {
    const response = await api.post<ApiResponse<AuthResponse>>(
      ENDPOINTS.AUTH.LOGIN,
      data
    )
    return response.data
  },

  async register(data: RegisterRequest) {
    const response = await api.post<ApiResponse<AuthResponse>>(
      ENDPOINTS.AUTH.REGISTER,
      data
    )
    return response.data
  },

  async refresh(refreshToken: string) {
    const response = await api.post<ApiResponse<AuthResponse>>(ENDPOINTS.AUTH.REFRESH, {
      refreshToken,
    })
    return response.data
  },

  async me() {
    const response = await api.get<ApiResponse<User>>(ENDPOINTS.AUTH.ME)
    return response.data
  },
}
