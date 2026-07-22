package com.lbtrainer.workout.application.port.inbound;

import com.lbtrainer.workout.application.dto.SessionRequest;
import com.lbtrainer.workout.application.dto.SessionResponse;

public interface StartWorkoutSessionUseCase {
    SessionResponse execute(SessionRequest request);
}
