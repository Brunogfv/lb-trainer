package com.lbtrainer.workout.application.port.outbound;

import com.lbtrainer.workout.domain.WorkoutPlan;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.Optional;
import java.util.UUID;

public interface WorkoutPlanRepository {

    Optional<WorkoutPlan> findById(UUID id);

    WorkoutPlan save(WorkoutPlan workoutPlan);

    Page<WorkoutPlan> findByClientId(UUID clientId, Pageable pageable);

    Page<WorkoutPlan> findAll(Pageable pageable);
}
