package com.lbtrainer.client.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.auth.domain.UserRole;
import com.lbtrainer.client.application.dto.ClientRequest;
import com.lbtrainer.client.application.dto.ClientResponse;
import com.lbtrainer.client.application.port.inbound.CreateClientUseCase;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.shared.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CreateClientService implements CreateClientUseCase {

    private final UserRepository userRepository;
    private final ClientRepository clientRepository;
    private final PasswordEncoder passwordEncoder;
    private final PersonalTrainerRepository personalTrainerRepository;

    @Override
    public ClientResponse execute(ClientRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
        user.setRole(UserRole.CLIENT);
        user = userRepository.save(user);

        ClientProfile profile = new ClientProfile();
        profile.setUserId(user.getId());
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new RuntimeException("Personal trainer not found for user " + currentUserId));
        profile.setTrainerId(trainer.getId());
        profile.setBirthDate(request.getBirthDate());
        profile.setGender(request.getGender());
        profile.setHeight(request.getHeight());
        profile.setWeight(request.getWeight());
        profile.setHealthNotes(request.getHealthNotes());
        profile.setGoal(request.getGoal());
        profile = clientRepository.save(profile);

        return ClientResponse.builder()
                .id(profile.getId())
                .trainerId(profile.getTrainerId())
                .userId(profile.getUserId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .birthDate(profile.getBirthDate())
                .gender(profile.getGender())
                .height(profile.getHeight())
                .weight(profile.getWeight())
                .goal(profile.getGoal())
                .healthNotes(profile.getHealthNotes())
                .active(profile.isActive())
                .createdAt(profile.getCreatedAt())
                .updatedAt(profile.getUpdatedAt())
                .build();
    }
}
