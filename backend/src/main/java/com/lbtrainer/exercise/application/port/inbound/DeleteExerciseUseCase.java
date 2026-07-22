package com.lbtrainer.exercise.application.port.inbound;

import java.util.UUID;

public interface DeleteExerciseUseCase {
    void deleteById(UUID id);
}
