package com.lbtrainer.auth.application.port.inbound;

import com.lbtrainer.auth.application.dto.AuthResponse;
import com.lbtrainer.auth.application.dto.LoginRequest;

public interface AuthenticateUserUseCase {

    AuthResponse execute(LoginRequest request);
}
