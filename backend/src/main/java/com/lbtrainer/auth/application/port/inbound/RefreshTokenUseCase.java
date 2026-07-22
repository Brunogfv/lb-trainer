package com.lbtrainer.auth.application.port.inbound;

import com.lbtrainer.auth.application.dto.AuthResponse;
import com.lbtrainer.auth.application.dto.RefreshTokenRequest;

public interface RefreshTokenUseCase {

    AuthResponse execute(RefreshTokenRequest request);
}
