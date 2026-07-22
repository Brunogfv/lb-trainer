package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.domain.WorkoutSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface WorkoutSessionJpaRepository extends JpaRepository<WorkoutSession, UUID> {

    Optional<WorkoutSession> findFirstByClientIdOrderByDateDesc(UUID clientId);

    long countByClientIdAndDateBetween(UUID clientId, LocalDate start, LocalDate end);
}
