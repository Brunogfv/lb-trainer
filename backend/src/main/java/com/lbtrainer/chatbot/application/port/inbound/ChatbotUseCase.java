package com.lbtrainer.chatbot.application.port.inbound;

import com.lbtrainer.chatbot.application.dto.ChatbotRequest;
import com.lbtrainer.chatbot.application.dto.ChatbotResponse;

public interface ChatbotUseCase {
    ChatbotResponse ask(ChatbotRequest request);
}
