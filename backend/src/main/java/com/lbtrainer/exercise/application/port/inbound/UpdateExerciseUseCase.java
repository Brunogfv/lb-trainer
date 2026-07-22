package com.lbtrainer.exercise.application.port.inbound;

import com.lbtrainer.exercise.application.dto.ExerciseRequest;
import com.lbtrainer.exercise.application.dto.ExerciseResponse;

import java.util.UUID;

public interface UpdateExerciseUseCase {
    ExerciseResponse execute(UUID id, ExerciseRequest request);
}
