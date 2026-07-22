import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse } from '@/types/api';

export interface ChurnSignal {
  name: string;
  status: string;
  points: number;
}

export interface ChurnAnalysisResponse {
  riskLevel: string;
  score: number;
  signals: ChurnSignal[];
  summary: string;
  recommendations: string[];
}

export const churnService = {
  async analyze(clientId: string) {
    return api.get<ApiResponse<ChurnAnalysisResponse>>(ENDPOINTS.AI.CHURN_ANALYSIS(clientId));
  },
};
