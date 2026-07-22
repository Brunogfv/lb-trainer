package com.lbtrainer.exercise.application.port.inbound;

import com.lbtrainer.exercise.application.dto.ExerciseResponse;

import java.util.UUID;

public interface GetExerciseUseCase {
    ExerciseResponse getById(UUID id);
}
