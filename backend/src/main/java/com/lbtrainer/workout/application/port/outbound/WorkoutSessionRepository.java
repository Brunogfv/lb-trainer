package com.lbtrainer.workout.application.port.outbound;

import com.lbtrainer.workout.domain.WorkoutSession;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

public interface WorkoutSessionRepository {

    Optional<WorkoutSession> findById(UUID id);

    WorkoutSession save(WorkoutSession workoutSession);

    Optional<WorkoutSession> findFirstByClientIdOrderByDateDesc(UUID clientId);

    long countByClientIdAndDateBetween(UUID clientId, LocalDate start, LocalDate end);
}
