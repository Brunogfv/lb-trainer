package com.lbtrainer.auth.application.service;

import com.lbtrainer.auth.application.dto.AuthResponse;
import com.lbtrainer.auth.application.dto.RefreshTokenRequest;
import com.lbtrainer.auth.application.dto.UserResponse;
import com.lbtrainer.auth.application.port.inbound.RefreshTokenUseCase;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.auth.infrastructure.security.JwtTokenProvider;
import com.lbtrainer.shared.exception.UnauthorizedException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RefreshTokenService implements RefreshTokenUseCase {

    private final UserRepository userRepository;
    private final JwtTokenProvider tokenProvider;

    @Override
    public AuthResponse execute(RefreshTokenRequest request) {
        if (!tokenProvider.validateToken(request.getRefreshToken())) {
            throw new UnauthorizedException("Invalid or expired refresh token");
        }

        var userId = tokenProvider.getUserIdFromToken(request.getRefreshToken());
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UnauthorizedException("User not found"));

        String newAccessToken = tokenProvider.generateAccessToken(user);
        String newRefreshToken = tokenProvider.generateRefreshToken(user);

        UserResponse userResponse = UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .build();

        return AuthResponse.builder()
                .token(newAccessToken)
                .refreshToken(newRefreshToken)
                .expiresIn(tokenProvider.getExpirationInMillis())
                .user(userResponse)
                .build();
    }
}
