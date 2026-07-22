package com.lbtrainer.workout.application.port.inbound;

import com.lbtrainer.workout.application.dto.GeneratePlanRequest;
import com.lbtrainer.workout.application.dto.GeneratePlanResponse;

public interface GeneratePlanUseCase {
    GeneratePlanResponse execute(GeneratePlanRequest request);
}
