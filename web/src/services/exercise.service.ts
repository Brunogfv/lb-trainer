import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type {
  ApiResponse,
  Exercise,
  ExerciseFormData,
  PagedResponse,
  ExerciseFilterParams,
} from '@/types'

export const exerciseService = {
  async list(params?: ExerciseFilterParams) {
    const response = await api.get<ApiResponse<PagedResponse<Exercise>>>(
      ENDPOINTS.EXERCISES.BASE,
      { params }
    )
    return response.data
  },

  async getById(id: string) {
    const response = await api.get<ApiResponse<Exercise>>(ENDPOINTS.EXERCISES.BY_ID(id))
    return response.data
  },

  async create(data: ExerciseFormData) {
    const response = await api.post<ApiResponse<Exercise>>(ENDPOINTS.EXERCISES.BASE, data)
    return response.data
  },

  async update(id: string, data: Partial<ExerciseFormData>) {
    const response = await api.put<ApiResponse<Exercise>>(ENDPOINTS.EXERCISES.BY_ID(id), data)
    return response.data
  },

  async delete(id: string) {
    const response = await api.delete<ApiResponse<void>>(ENDPOINTS.EXERCISES.BY_ID(id))
    return response.data
  },
}
