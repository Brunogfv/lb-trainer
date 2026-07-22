package com.lbtrainer.workout.application.port.outbound;

import com.lbtrainer.workout.domain.WorkoutDay;

import java.util.Optional;
import java.util.UUID;

public interface WorkoutDayRepository {

    Optional<WorkoutDay> findById(UUID id);
}
