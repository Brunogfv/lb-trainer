import { useMutation } from '@tanstack/react-query';
import { chatbotService, ChatbotRequest } from '@/services/chatbot.service';

export function useAskChatbot() {
  return useMutation({
    mutationFn: (data: ChatbotRequest) => chatbotService.ask(data),
  });
}
