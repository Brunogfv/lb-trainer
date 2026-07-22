import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type {
  ApiResponse,
  Progress,
  ProgressFormData,
  PagedResponse,
  PaginationParams,
} from '@/types'

import type { ProgressAnalysisResponse, FormAnalysisResponse } from '@/types'

export const progressService = {
  async listByClient(clientId: string, params?: PaginationParams) {
    const response = await api.get<ApiResponse<PagedResponse<Progress>>>(
      ENDPOINTS.PROGRESS.BY_CLIENT(clientId),
      { params }
    )
    return response.data
  },

  async getById(id: string) {
    const response = await api.get<ApiResponse<Progress>>(ENDPOINTS.PROGRESS.BY_ID(id))
    return response.data
  },

  async create(data: ProgressFormData) {
    const response = await api.post<ApiResponse<Progress>>(ENDPOINTS.PROGRESS.BASE, data)
    return response.data
  },

  async update(id: string, data: Partial<ProgressFormData>) {
    const response = await api.put<ApiResponse<Progress>>(ENDPOINTS.PROGRESS.BY_ID(id), data)
    return response.data
  },

  async delete(id: string) {
    const response = await api.delete<ApiResponse<void>>(ENDPOINTS.PROGRESS.BY_ID(id))
    return response.data
  },

  async analysis(clientId: string) {
    const response = await api.get<ApiResponse<ProgressAnalysisResponse>>(
      ENDPOINTS.PROGRESS.ANALYSIS(clientId)
    )
    return response.data
  },

  async formAnalysis(formData: FormData) {
    const response = await api.post<ApiResponse<FormAnalysisResponse>>(
      ENDPOINTS.PROGRESS.FORM_ANALYSIS,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return response.data
  },
}
