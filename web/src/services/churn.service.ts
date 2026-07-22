import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type { ApiResponse, ChurnAnalysisResponse } from '@/types'

export const churnService = {
  async analyze(clientId: string) {
    const response = await api.get<ApiResponse<ChurnAnalysisResponse>>(
      ENDPOINTS.CLIENTS.CHURN_ANALYSIS(clientId)
    )
    return response.data
  },
}
