package com.lbtrainer.workout.application.port.outbound;

import com.lbtrainer.workout.domain.ExerciseSet;

import java.util.Optional;
import java.util.UUID;

public interface ExerciseSetRepository {

    Optional<ExerciseSet> findById(UUID id);

    ExerciseSet save(ExerciseSet exerciseSet);
}
