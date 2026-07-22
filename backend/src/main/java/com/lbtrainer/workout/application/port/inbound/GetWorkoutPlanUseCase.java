package com.lbtrainer.workout.application.port.inbound;

import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;

import java.util.UUID;

public interface GetWorkoutPlanUseCase {
    WorkoutPlanResponse execute(UUID id);
}
