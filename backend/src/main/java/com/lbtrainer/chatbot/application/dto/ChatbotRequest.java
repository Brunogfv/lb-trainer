package com.lbtrainer.chatbot.application.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record ChatbotRequest(
        @NotBlank String question,
        @NotNull UUID clientId
) {}
