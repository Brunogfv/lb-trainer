package com.lbtrainer.chatbot.application.dto;

import java.util.List;

public record ChatbotResponse(
        String answer,
        String intent,
        List<String> suggestions
) {}
