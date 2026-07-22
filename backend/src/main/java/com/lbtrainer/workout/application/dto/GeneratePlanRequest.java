package com.lbtrainer.workout.application.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record GeneratePlanRequest(
        @NotBlank String goal,
        String experienceLevel,
        String availableEquipment,
        String limitations,
        Integer daysPerWeek,
        Boolean clientAssigned
) {}
