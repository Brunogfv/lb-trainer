package com.lbtrainer.workout.application.dto;

import com.lbtrainer.workout.domain.DayOfWeek;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record WorkoutDayRequest(
        @NotNull DayOfWeek dayOfWeek,
        @NotBlank String name,
        String notes,
        int order,
        List<WorkoutExerciseRequest> exercises
) {}
