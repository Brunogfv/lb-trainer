package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.domain.WorkoutDay;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface WorkoutDayJpaRepository extends JpaRepository<WorkoutDay, UUID> {
}
