package com.lbtrainer.workout.application.dto;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.UUID;

public record SessionRequest(
        @NotNull UUID clientId,
        @NotNull UUID workoutDayId,
        @NotNull LocalDate date
) {}
