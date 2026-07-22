import api from './api'
import { ENDPOINTS } from '@/constants/api'
import type { ApiResponse, ChatbotRequest, ChatbotResponse } from '@/types'

export const chatbotService = {
  async ask(data: ChatbotRequest) {
    const response = await api.post<ApiResponse<ChatbotResponse>>(ENDPOINTS.CHATBOT.ASK, data)
    return response.data
  },
}
