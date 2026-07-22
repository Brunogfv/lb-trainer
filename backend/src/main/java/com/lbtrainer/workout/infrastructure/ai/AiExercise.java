package com.lbtrainer.workout.infrastructure.ai;

import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.MuscleGroup;

public record AiExercise(
        String exerciseName,
        int sets,
        int reps,
        int restTime,
        String notes,
        MuscleGroup muscleGroup,
        Equipment equipment,
        DifficultyLevel difficulty
) {}
