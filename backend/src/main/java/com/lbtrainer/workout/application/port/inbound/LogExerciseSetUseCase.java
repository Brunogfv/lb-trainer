package com.lbtrainer.workout.application.port.inbound;

import com.lbtrainer.workout.application.dto.SetLogRequest;
import com.lbtrainer.workout.application.dto.SetResponse;

import java.util.UUID;

public interface LogExerciseSetUseCase {
    SetResponse logSet(UUID sessionId, SetLogRequest request);
}
