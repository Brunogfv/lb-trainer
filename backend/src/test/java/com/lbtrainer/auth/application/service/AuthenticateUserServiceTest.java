package com.lbtrainer.auth.application.service;

import com.lbtrainer.auth.application.dto.AuthResponse;
import com.lbtrainer.auth.application.dto.LoginRequest;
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
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthenticateUserServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private JwtTokenProvider tokenProvider;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private AuthenticateUserService service;

    @BeforeEach
    void setUp() {
        service = new AuthenticateUserService(userRepository, passwordEncoder, tokenProvider);
    }

    @Test
    void shouldAuthenticateSuccessfully() {
        var password = "123456";
        var user = createUser(UUID.randomUUID(), "John", "john@email.com", password);
        var request = new LoginRequest("john@email.com", password);

        when(userRepository.findByEmail(request.getEmail())).thenReturn(Optional.of(user));
        when(tokenProvider.generateAccessToken(user)).thenReturn("access-token");
        when(tokenProvider.generateRefreshToken(user)).thenReturn("refresh-token");
        when(tokenProvider.getExpirationInMillis()).thenReturn(900000L);

        AuthResponse response = service.execute(request);

        assertThat(response.getToken()).isEqualTo("access-token");
        assertThat(response.getUser().getEmail()).isEqualTo("john@email.com");
    }

    @Test
    void shouldThrowWhenEmailNotFound() {
        var request = new LoginRequest("unknown@email.com", "123456");

        when(userRepository.findByEmail(request.getEmail())).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.execute(request))
                .isInstanceOf(UnauthorizedException.class)
                .hasMessageContaining("Invalid email or password");
    }

    @Test
    void shouldThrowWhenPasswordIsWrong() {
        var user = createUser(UUID.randomUUID(), "John", "john@email.com", "correct-password");
        var request = new LoginRequest("john@email.com", "wrong-password");

        when(userRepository.findByEmail(request.getEmail())).thenReturn(Optional.of(user));

        assertThatThrownBy(() -> service.execute(request))
                .isInstanceOf(UnauthorizedException.class)
                .hasMessageContaining("Invalid email or password");
    }

    private User createUser(UUID id, String name, String email, String rawPassword) {
        User user = new User();
        user.setId(id);
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setRole(UserRole.TRAINER);
        user.setActive(true);
        return user;
    }
}
