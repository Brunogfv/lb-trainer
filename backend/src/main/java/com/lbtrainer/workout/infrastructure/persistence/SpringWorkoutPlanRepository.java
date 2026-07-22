package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.application.port.outbound.WorkoutPlanRepository;
import com.lbtrainer.workout.domain.WorkoutPlan;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringWorkoutPlanRepository implements WorkoutPlanRepository {

    private final WorkoutPlanJpaRepository jpaRepository;

    @Override
    public Optional<WorkoutPlan> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public WorkoutPlan save(WorkoutPlan workoutPlan) {
        return jpaRepository.save(workoutPlan);
    }

    @Override
    public Page<WorkoutPlan> findByClientId(UUID clientId, Pageable pageable) {
        return jpaRepository.findByClientId(clientId, pageable);
    }

    @Override
    public Page<WorkoutPlan> findAll(Pageable pageable) {
        return jpaRepository.findAll(pageable);
    }
}
