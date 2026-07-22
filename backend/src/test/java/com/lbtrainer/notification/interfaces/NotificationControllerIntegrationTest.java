package com.lbtrainer.notification.interfaces;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.lbtrainer.auth.application.dto.RegisterRequest;
import com.lbtrainer.auth.domain.UserRole;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class NotificationControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String jwtToken;
    private String trainerId;

    @BeforeEach
    void setUp() throws Exception {
        var registerRequest = new RegisterRequest(
                "Notification User",
                "notif-test-" + System.currentTimeMillis() + "@test.com",
                "password123",
                UserRole.TRAINER,
                "NOTIF-CREF-" + System.currentTimeMillis()
        );

        MvcResult registerResult = mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isCreated())
                .andReturn();

        String json = registerResult.getResponse().getContentAsString();
        JsonNode root = objectMapper.readTree(json);
        jwtToken = root.get("data").get("token").asText();
        trainerId = root.get("data").get("user").get("id").asText();
    }

    @Test
    void shouldListNotifications() throws Exception {
        mockMvc.perform(get("/notifications")
                        .header("Authorization", "Bearer " + jwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray());
    }

    @Test
    void shouldListUnreadNotifications() throws Exception {
        mockMvc.perform(get("/notifications")
                        .param("unreadOnly", "true")
                        .header("Authorization", "Bearer " + jwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").isArray());
    }

    @Test
    void shouldSendNotification() throws Exception {

        mockMvc.perform(post("/notifications/send")
                        .param("userId", trainerId)
                        .param("title", "Workout Reminder")
                        .param("message", "Don't forget your workout today!")
                        .param("type", "WORKOUT_REMINDER")
                        .header("Authorization", "Bearer " + jwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Notification sent successfully"));
    }

    @Test
    void shouldReturn403WhenNotAuthenticated() throws Exception {
        mockMvc.perform(get("/notifications"))
                .andExpect(status().isForbidden());
    }
}
