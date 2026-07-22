import api from './api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { Payment } from '@/types/payment';

export const paymentService = {
  async list(params?: { page?: number; size?: number; status?: string }) {
    return api.get<ApiResponse<PagedResponse<Payment>>>('/payments', { params });
  },

  async getById(id: string) {
    return api.get<ApiResponse<Payment>>(`/payments/${id}`);
  },

  async markAsPaid(id: string, paidDate?: string) {
    return api.put<ApiResponse<Payment>>(`/payments/${id}/pay`, { paidDate });
  },
};
