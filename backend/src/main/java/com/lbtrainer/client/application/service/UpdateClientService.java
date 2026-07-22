package com.lbtrainer.client.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.client.application.dto.ClientRequest;
import com.lbtrainer.client.application.dto.ClientResponse;
import com.lbtrainer.client.application.port.inbound.UpdateClientUseCase;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.exception.UnauthorizedException;
import com.lbtrainer.shared.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UpdateClientService implements UpdateClientUseCase {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final PersonalTrainerRepository personalTrainerRepository;

    @Override
    public ClientResponse execute(UUID id, ClientRequest request) {
        ClientProfile profile = clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ClientProfile", "id", id));

        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new RuntimeException("Personal trainer not found for user " + currentUserId));
        UUID trainerId = trainer.getId();
        if (!profile.getTrainerId().equals(trainerId)) {
            throw new UnauthorizedException("You are not allowed to update this client");
        }

        UUID userId = profile.getUserId();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        userRepository.save(user);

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
