package com.lbtrainer.workout.application.dto;

import java.util.List;

public record GeneratePlanResponse(
        WorkoutPlanResponse plan,
        String rawPrompt,
        String rawResponse
) {}
