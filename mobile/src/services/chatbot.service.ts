import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse } from '@/types/api';

export interface ChatbotRequest {
  clientId: string;
  question: string;
}

export interface ChatbotResponse {
  message: string;
  intent: string;
  suggestions: string[];
}

export const chatbotService = {
  async ask(data: ChatbotRequest) {
    return api.post<ApiResponse<ChatbotResponse>>(ENDPOINTS.AI.CHATBOT_ASK, data);
  },
};
