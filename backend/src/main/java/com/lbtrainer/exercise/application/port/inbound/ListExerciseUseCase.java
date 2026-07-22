package com.lbtrainer.exercise.application.port.inbound;

import com.lbtrainer.exercise.application.dto.ExerciseResponse;
import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.MuscleGroup;
import com.lbtrainer.shared.dto.PagedResponse;

public interface ListExerciseUseCase {
    PagedResponse<ExerciseResponse> execute(int page, int size, MuscleGroup muscleGroup, Equipment equipment, DifficultyLevel difficulty);
}
