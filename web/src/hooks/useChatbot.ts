import { useMutation } from '@tanstack/react-query'
import { chatbotService } from '@/services/chatbot.service'
import type { ChatbotRequest } from '@/types'

export function useAskChatbot() {
  return useMutation({
    mutationFn: (data: ChatbotRequest) => chatbotService.ask(data),
  })
}
