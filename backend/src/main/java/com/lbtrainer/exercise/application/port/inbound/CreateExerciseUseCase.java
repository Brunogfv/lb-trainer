package com.lbtrainer.exercise.application.port.inbound;

import com.lbtrainer.exercise.application.dto.ExerciseRequest;
import com.lbtrainer.exercise.application.dto.ExerciseResponse;

public interface CreateExerciseUseCase {
    ExerciseResponse execute(ExerciseRequest request);
}
