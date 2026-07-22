package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.domain.ExerciseSet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ExerciseSetJpaRepository extends JpaRepository<ExerciseSet, UUID> {
}
