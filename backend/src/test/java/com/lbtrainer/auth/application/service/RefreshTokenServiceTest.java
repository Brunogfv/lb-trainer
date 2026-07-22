package com.lbtrainer.auth.application.service;

import com.lbtrainer.auth.application.dto.RefreshTokenRequest;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.auth.domain.UserRole;
import com.lbtrainer.auth.infrastructure.security.JwtTokenProvider;
import com.lbtrainer.shared.exception.UnauthorizedException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RefreshTokenServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private JwtTokenProvider tokenProvider;

    private RefreshTokenService service;

    @BeforeEach
    void setUp() {
        service = new RefreshTokenService(userRepository, tokenProvider);
    }

    @Test
    void shouldThrowWhenRefreshTokenIsInvalid() {
        var request = new RefreshTokenRequest("invalid-token");

        when(tokenProvider.validateToken(request.getRefreshToken())).thenReturn(false);

        assertThatThrownBy(() -> service.execute(request))
                .isInstanceOf(UnauthorizedException.class)
                .hasMessageContaining("Invalid or expired refresh token");
    }

    @Test
    void shouldThrowWhenUserNotFound() {
        var request = new RefreshTokenRequest("valid-token");
        var userId = UUID.randomUUID();

        when(tokenProvider.validateToken(request.getRefreshToken())).thenReturn(true);
        when(tokenProvider.getUserIdFromToken(request.getRefreshToken())).thenReturn(userId);
        when(userRepository.findById(userId)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.execute(request))
                .isInstanceOf(UnauthorizedException.class)
                .hasMessageContaining("User not found");
    }
}
