import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type {
  ApiResponse,
  Client,
  ClientFormData,
  PagedResponse,
  ClientFilterParams,
} from '@/types'

export const clientService = {
  async list(params?: ClientFilterParams) {
    const response = await api.get<ApiResponse<PagedResponse<Client>>>(ENDPOINTS.CLIENTS.BASE, {
      params,
    })
    return response.data
  },

  async getById(id: string) {
    const response = await api.get<ApiResponse<Client>>(ENDPOINTS.CLIENTS.BY_ID(id))
    return response.data
  },

  async create(data: ClientFormData) {
    const response = await api.post<ApiResponse<Client>>(ENDPOINTS.CLIENTS.BASE, data)
    return response.data
  },

  async update(id: string, data: Partial<ClientFormData>) {
    const response = await api.put<ApiResponse<Client>>(ENDPOINTS.CLIENTS.BY_ID(id), data)
    return response.data
  },

  async delete(id: string) {
    const response = await api.delete<ApiResponse<void>>(ENDPOINTS.CLIENTS.BY_ID(id))
    return response.data
  },
}
