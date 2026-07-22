package com.lbtrainer.workout.application.dto;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record WorkoutExerciseRequest(
        @NotNull UUID exerciseId,
        int sets,
        int reps,
        int restTime,
        int order,
        String notes
) {}
