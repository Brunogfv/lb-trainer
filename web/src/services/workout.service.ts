import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type {
  ApiResponse,
  WorkoutPlan,
  WorkoutPlanFormData,
  PagedResponse,
  WorkoutFilterParams,
  GeneratePlanRequest,
} from '@/types'

export const workoutService = {
  async list(params?: WorkoutFilterParams) {
    const response = await api.get<ApiResponse<PagedResponse<WorkoutPlan>>>(
      ENDPOINTS.WORKOUTS.BASE,
      { params }
    )
    return response.data
  },

  async getById(id: string) {
    const response = await api.get<ApiResponse<WorkoutPlan>>(ENDPOINTS.WORKOUTS.BY_ID(id))
    return response.data
  },

  async create(data: WorkoutPlanFormData) {
    const response = await api.post<ApiResponse<WorkoutPlan>>(ENDPOINTS.WORKOUTS.BASE, data)
    return response.data
  },

  async update(id: string, data: Partial<WorkoutPlanFormData>) {
    const response = await api.put<ApiResponse<WorkoutPlan>>(ENDPOINTS.WORKOUTS.BY_ID(id), data)
    return response.data
  },

  async delete(id: string) {
    const response = await api.delete<ApiResponse<void>>(ENDPOINTS.WORKOUTS.BY_ID(id))
    return response.data
  },

  async generate(data: GeneratePlanRequest) {
    const response = await api.post<ApiResponse<WorkoutPlan>>(ENDPOINTS.WORKOUTS.GENERATE, data)
    return response.data
  },
}
