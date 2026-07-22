import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse } from '@/types/api';
import { ProgressRecord } from '@/types/progress';

export const progressService = {
  async getProgress(clientId?: string, startDate?: string, endDate?: string) {
    const params: any = {};
    if (clientId) params.clientId = clientId;
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    return api.get<ApiResponse<ProgressRecord[]>>(ENDPOINTS.PROGRESS, { params });
  },

  async logProgress(data: { weight: number; date: string; notes?: string; measurements?: { type: string; value: number; unit: string }[] }) {
    return api.post<ApiResponse<ProgressRecord>>(ENDPOINTS.PROGRESS, data);
  },

  async getAnalysis(clientId: string) {
    return api.get<ApiResponse<any>>(ENDPOINTS.AI.PROGRESS_ANALYSIS(clientId));
  },

  async analyzeForm(formData: FormData) {
    return api.post<ApiResponse<any>>(ENDPOINTS.AI.FORM_ANALYSIS, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
