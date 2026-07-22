package com.lbtrainer.workout.application.port.inbound;

import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;
import com.lbtrainer.workout.domain.PlanStatus;

import java.util.UUID;

public interface ListWorkoutPlanUseCase {
    PagedResponse<WorkoutPlanResponse> execute(int page, int size, String search, PlanStatus status, UUID clientId);
}
