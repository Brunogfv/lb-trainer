package com.lbtrainer.auth.application.port.inbound;

import com.lbtrainer.auth.application.dto.AuthResponse;
import com.lbtrainer.auth.application.dto.RegisterRequest;

public interface RegisterUserUseCase {

    AuthResponse execute(RegisterRequest request);
}
