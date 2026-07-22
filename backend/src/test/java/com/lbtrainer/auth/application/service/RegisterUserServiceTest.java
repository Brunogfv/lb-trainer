package com.lbtrainer.auth.application.service;

import com.lbtrainer.auth.application.dto.AuthResponse;
import com.lbtrainer.auth.application.dto.RegisterRequest;
import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.*;
import com.lbtrainer.auth.infrastructure.security.JwtTokenProvider;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.shared.exception.BusinessException;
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
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RegisterUserServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private PersonalTrainerRepository personalTrainerRepository;
    @Mock
    private ClientRepository clientRepository;
    @Mock
    private JwtTokenProvider tokenProvider;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private RegisterUserService service;

    @BeforeEach
    void setUp() {
        service = new RegisterUserService(userRepository, passwordEncoder, tokenProvider,
                personalTrainerRepository, clientRepository);
    }

    @Test
    void shouldRegisterTrainerSuccessfully() {
        var request = new RegisterRequest("John", "john@email.com", "123456", UserRole.TRAINER, "12345-G/SP");
        var savedUser = createUser(UUID.randomUUID(), "John", "john@email.com", UserRole.TRAINER);

        when(userRepository.existsByEmail(request.getEmail())).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(personalTrainerRepository.existsByCref(request.getCref())).thenReturn(false);
        when(tokenProvider.generateAccessToken(savedUser)).thenReturn("access-token");
        when(tokenProvider.generateRefreshToken(savedUser)).thenReturn("refresh-token");
        when(tokenProvider.getExpirationInMillis()).thenReturn(900000L);

        AuthResponse response = service.execute(request);

        assertThat(response.getToken()).isEqualTo("access-token");
        assertThat(response.getRefreshToken()).isEqualTo("refresh-token");
        assertThat(response.getUser().getEmail()).isEqualTo("john@email.com");
        verify(userRepository).save(any(User.class));
        verify(personalTrainerRepository).save(any());
    }

    @Test
    void shouldRegisterClientSuccessfully() {
        var request = new RegisterRequest("Jane", "jane@email.com", "123456", UserRole.CLIENT, null);
        var savedUser = createUser(UUID.randomUUID(), "Jane", "jane@email.com", UserRole.CLIENT);

        when(userRepository.existsByEmail(request.getEmail())).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(tokenProvider.generateAccessToken(savedUser)).thenReturn("access-token");
        when(tokenProvider.generateRefreshToken(savedUser)).thenReturn("refresh-token");
        when(tokenProvider.getExpirationInMillis()).thenReturn(900000L);

        AuthResponse response = service.execute(request);

        assertThat(response.getToken()).isEqualTo("access-token");
        verify(clientRepository).save(any());
    }

    @Test
    void shouldThrowWhenEmailAlreadyExists() {
        var request = new RegisterRequest("John", "existing@email.com", "123456", UserRole.TRAINER, "12345-G/SP");

        when(userRepository.existsByEmail(request.getEmail())).thenReturn(true);

        assertThatThrownBy(() -> service.execute(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("Email already registered");

        verify(userRepository, never()).save(any());
    }

    @Test
    void shouldThrowWhenCrefAlreadyExists() {
        var request = new RegisterRequest("John", "john@email.com", "123456", UserRole.TRAINER, "existing-cref");

        when(userRepository.existsByEmail(request.getEmail())).thenReturn(false);
        when(personalTrainerRepository.existsByCref(request.getCref())).thenReturn(true);

        assertThatThrownBy(() -> service.execute(request))
                .isInstanceOf(BusinessException.class)
                .hasMessageContaining("CREF already registered");
    }

    private User createUser(UUID id, String name, String email, UserRole role) {
        User user = new User();
        user.setId(id);
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode("123456"));
        user.setRole(role);
        user.setActive(true);
        return user;
    }
}
