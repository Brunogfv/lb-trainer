package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.domain.WorkoutPlan;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface WorkoutPlanJpaRepository extends JpaRepository<WorkoutPlan, UUID> {

    Page<WorkoutPlan> findByClientId(UUID clientId, Pageable pageable);
}
