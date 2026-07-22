package com.lbtrainer.workout.infrastructure.ai;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.MuscleGroup;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.List;

@Component
@ConditionalOnProperty(name = "openai.api-key")
public class OpenAIClient implements AIClient {

    private static final String API_URL = "https://api.openai.com/v1/chat/completions";
    private static final String MODEL = "gpt-4o-mini";

    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public OpenAIClient(
            @Value("${openai.api-key}") String apiKey,
            ObjectMapper objectMapper) {
        this.restClient = RestClient.builder()
                .baseUrl(API_URL)
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .defaultHeader("Content-Type", MediaType.APPLICATION_JSON_VALUE)
                .build();
        this.objectMapper = objectMapper;
    }

    @Override
    public AiPlanResult generatePlan(String prompt) {
        String systemMessage = """
                You are a specialized fitness AI assistant. Generate complete workout plans in JSON format.
                Always respond with valid JSON only, no markdown formatting, no code fences.
                """;

        var request = new OpenAIRequest(
                MODEL,
                List.of(
                        new OpenAIRequest.Message("system", systemMessage),
                        new OpenAIRequest.Message("user", prompt)
                ),
                0.7,
                2000
        );

        String responseBody = restClient.post()
                .body(request)
                .retrieve()
                .body(String.class);

        return parseResponse(responseBody);
    }

    private AiPlanResult parseResponse(String responseBody) {
        try {
            JsonNode root = objectMapper.readTree(responseBody);
            String content = root.path("choices").get(0).path("message").path("content").asText();
            JsonNode planJson = objectMapper.readTree(content);
            return parsePlanJson(planJson);
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse AI response: " + e.getMessage(), e);
        }
    }

    private AiPlanResult parsePlanJson(JsonNode node) throws JsonProcessingException {
        String name = node.path("name").asText("Generated Plan");
        String description = node.path("description").asText("");

        List<AiDay> days = new ArrayList<>();
        JsonNode daysNode = node.path("days");
        if (daysNode.isArray()) {
            for (JsonNode dayNode : daysNode) {
                String dayOfWeek = dayNode.path("dayOfWeek").asText();
                String dayName = dayNode.path("name").asText();
                List<AiExercise> exercises = new ArrayList<>();
                JsonNode exercisesNode = dayNode.path("exercises");
                if (exercisesNode.isArray()) {
                    for (JsonNode exNode : exercisesNode) {
                        String mg = exNode.path("muscleGroup").asText(null);
                        String eq = exNode.path("equipment").asText(null);
                        String diff = exNode.path("difficulty").asText(null);
                        exercises.add(new AiExercise(
                                exNode.path("exerciseName").asText(),
                                exNode.path("sets").asInt(3),
                                exNode.path("reps").asInt(10),
                                exNode.path("restTime").asInt(60),
                                exNode.path("notes").asText(null),
                                mg != null ? MuscleGroup.valueOf(mg.toUpperCase()) : null,
                                eq != null ? Equipment.valueOf(eq.toUpperCase()) : null,
                                diff != null ? DifficultyLevel.valueOf(diff.toUpperCase()) : null
                        ));
                    }
                }
                days.add(new AiDay(dayOfWeek, dayName, exercises));
            }
        }
        return new AiPlanResult(name, description, days);
    }
}

record OpenAIRequest(String model, List<OpenAIRequest.Message> messages, double temperature, int maxTokens) {
    record Message(String role, String content) {}
}
