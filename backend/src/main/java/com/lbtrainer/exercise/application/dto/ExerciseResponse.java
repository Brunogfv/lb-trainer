package com.lbtrainer.exercise.application.dto;

import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.MuscleGroup;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExerciseResponse {

    private UUID id;
    private String name;
    private String description;
    private MuscleGroup muscleGroup;
    private Equipment equipment;
    private DifficultyLevel difficulty;
    private String videoUrl;
    private String imageUrl;
    private boolean isCustom;
    private UUID createdBy;
    private boolean active;
    private Instant createdAt;
    private Instant updatedAt;
}
