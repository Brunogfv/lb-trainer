package com.lbtrainer.workout.application.port.inbound;

import com.lbtrainer.workout.application.dto.SessionResponse;

import java.util.UUID;

public interface GetSessionUseCase {
    SessionResponse getById(UUID id);
}
