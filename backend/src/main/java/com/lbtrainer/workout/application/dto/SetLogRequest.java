package com.lbtrainer.workout.application.dto;

import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.UUID;

public record SetLogRequest(
        @NotNull UUID workoutExerciseId,
        int reps,
        @NotNull BigDecimal weight,
        Integer rir,
        BigDecimal rpe,
        boolean completed
) {}
