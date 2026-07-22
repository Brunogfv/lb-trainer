import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type {
  ApiResponse,
  Payment,
  PaymentFormData,
  PagedResponse,
  PaymentFilterParams,
} from '@/types'

export const paymentService = {
  async list(params?: PaymentFilterParams) {
    const response = await api.get<ApiResponse<PagedResponse<Payment>>>(
      ENDPOINTS.PAYMENTS.BASE,
      { params }
    )
    return response.data
  },

  async getById(id: string) {
    const response = await api.get<ApiResponse<Payment>>(ENDPOINTS.PAYMENTS.BY_ID(id))
    return response.data
  },

  async create(data: PaymentFormData) {
    const response = await api.post<ApiResponse<Payment>>(ENDPOINTS.PAYMENTS.BASE, data)
    return response.data
  },

  async markAsPaid(id: string, paidDate?: string) {
    const response = await api.patch<ApiResponse<Payment>>(
      `${ENDPOINTS.PAYMENTS.BY_ID(id)}/pay`,
      { paidDate }
    )
    return response.data
  },

  async delete(id: string) {
    const response = await api.delete<ApiResponse<void>>(ENDPOINTS.PAYMENTS.BY_ID(id))
    return response.data
  },
}
