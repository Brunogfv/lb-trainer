package com.lbtrainer.auth.application.service;

import com.lbtrainer.auth.application.dto.AuthResponse;
import com.lbtrainer.auth.application.dto.RegisterRequest;
import com.lbtrainer.auth.application.dto.UserResponse;
import com.lbtrainer.auth.application.port.inbound.RegisterUserUseCase;
import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.auth.domain.UserRole;
import com.lbtrainer.auth.domain.TrainerPlan;
import com.lbtrainer.auth.infrastructure.security.JwtTokenProvider;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.shared.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RegisterUserService implements RegisterUserUseCase {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final PersonalTrainerRepository personalTrainerRepository;
    private final ClientRepository clientRepository;

    @Override
    @Transactional
    public AuthResponse execute(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException("Email already registered");
        }

        if (request.getRole() == UserRole.TRAINER && request.getCref() != null) {
            if (personalTrainerRepository.existsByCref(request.getCref())) {
                throw new BusinessException("CREF already registered");
            }
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        user = userRepository.save(user);

        if (request.getRole() == UserRole.TRAINER) {
            PersonalTrainer trainer = new PersonalTrainer();
            trainer.setUserId(user.getId());
            trainer.setCref(request.getCref());
            trainer.setPlan(TrainerPlan.FREE);
            personalTrainerRepository.save(trainer);
        } else if (request.getRole() == UserRole.CLIENT) {
            ClientProfile client = new ClientProfile();
            client.setUserId(user.getId());
            client.setGoal(com.lbtrainer.client.domain.HealthGoal.GENERAL);
            clientRepository.save(client);
        }

        String accessToken = tokenProvider.generateAccessToken(user);
        String refreshToken = tokenProvider.generateRefreshToken(user);

        UserResponse userResponse = UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .build();

        return AuthResponse.builder()
                .token(accessToken)
                .refreshToken(refreshToken)
                .expiresIn(tokenProvider.getExpirationInMillis())
                .user(userResponse)
                .build();
    }
}
