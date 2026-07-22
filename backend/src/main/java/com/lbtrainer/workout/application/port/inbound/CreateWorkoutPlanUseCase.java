package com.lbtrainer.workout.application.port.inbound;

import com.lbtrainer.workout.application.dto.WorkoutPlanRequest;
import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;

public interface CreateWorkoutPlanUseCase {
    WorkoutPlanResponse execute(WorkoutPlanRequest request);
}
