package com.lbtrainer.chatbot.interfaces;

import com.lbtrainer.chatbot.application.dto.ChatbotRequest;
import com.lbtrainer.chatbot.application.dto.ChatbotResponse;
import com.lbtrainer.chatbot.application.port.inbound.ChatbotUseCase;
import com.lbtrainer.shared.dto.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/chatbot")
@RequiredArgsConstructor
public class ChatbotController {

    private final ChatbotUseCase chatbotUseCase;

    @PostMapping("/ask")
    public ResponseEntity<ApiResponse<ChatbotResponse>> ask(@Valid @RequestBody ChatbotRequest request) {
        ChatbotResponse response = chatbotUseCase.ask(request);
        return ResponseEntity.ok(ApiResponse.of(response));
    }
}
