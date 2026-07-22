package com.lbtrainer.client.application.service;

import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.client.application.dto.ClientResponse;
import com.lbtrainer.client.application.port.inbound.GetClientUseCase;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class GetClientService implements GetClientUseCase {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;

    @Override
    public ClientResponse execute(UUID id) {
        ClientProfile profile = clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ClientProfile", "id", id));

        User user = userRepository.findById(profile.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", profile.getUserId()));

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
