package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.application.port.outbound.WorkoutSessionRepository;
import com.lbtrainer.workout.domain.WorkoutSession;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringWorkoutSessionRepository implements WorkoutSessionRepository {

    private final WorkoutSessionJpaRepository jpaRepository;

    @Override
    public Optional<WorkoutSession> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public WorkoutSession save(WorkoutSession workoutSession) {
        return jpaRepository.save(workoutSession);
    }

    @Override
    public Optional<WorkoutSession> findFirstByClientIdOrderByDateDesc(UUID clientId) {
        return jpaRepository.findFirstByClientIdOrderByDateDesc(clientId);
    }

    @Override
    public long countByClientIdAndDateBetween(UUID clientId, LocalDate start, LocalDate end) {
        return jpaRepository.countByClientIdAndDateBetween(clientId, start, end);
    }
}
