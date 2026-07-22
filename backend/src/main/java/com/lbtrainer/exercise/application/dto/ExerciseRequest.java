package com.lbtrainer.exercise.application.dto;

import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.MuscleGroup;
import jakarta.validation.constraints.NotBlank;

public record ExerciseRequest(
        @NotBlank(message = "Name is required") String name,
        String description,
        MuscleGroup muscleGroup,
        Equipment equipment,
        DifficultyLevel difficulty,
        String videoUrl,
        String imageUrl
) {}
