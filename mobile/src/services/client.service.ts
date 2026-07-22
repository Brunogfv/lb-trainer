import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { Client, ClientFormData } from '@/types/client';

export const clientService = {
  async list(params?: { page?: number; size?: number; search?: string }) {
    return api.get<ApiResponse<PagedResponse<Client>>>(ENDPOINTS.CLIENTS, { params });
  },

  async getById(id: string) {
    return api.get<ApiResponse<Client>>(`${ENDPOINTS.CLIENTS}/${id}`);
  },

  async create(data: ClientFormData) {
    return api.post<ApiResponse<Client>>(ENDPOINTS.CLIENTS, data);
  },

  async update(id: string, data: Partial<ClientFormData>) {
    return api.put<ApiResponse<Client>>(`${ENDPOINTS.CLIENTS}/${id}`, data);
  },

  async delete(id: string) {
    return api.delete<ApiResponse<void>>(`${ENDPOINTS.CLIENTS}/${id}`);
  },
};
