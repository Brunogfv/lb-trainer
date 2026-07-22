package com.lbtrainer.client.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.client.application.dto.ClientSummaryResponse;
import com.lbtrainer.client.application.port.inbound.ListClientUseCase;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ListClientService implements ListClientUseCase {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final PersonalTrainerRepository personalTrainerRepository;

    @Override
    public PagedResponse<ClientSummaryResponse> execute(int page, int size, String search) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new RuntimeException("Personal trainer not found for user " + currentUserId));
        UUID trainerId = trainer.getId();
        Pageable pageable = PageRequest.of(page, size);

        Page<ClientProfile> clientPage;
        if (search != null && !search.isBlank()) {
            List<ClientProfile> all = clientRepository.findByTrainerIdAndNameContaining(trainerId, search);
            int start = page * size;
            int end = Math.min(start + size, all.size());
            List<ClientProfile> pageContent = all.isEmpty() || start >= all.size()
                    ? Collections.emptyList()
                    : all.subList(start, end);
            clientPage = new PageImpl<>(pageContent, pageable, all.size());
        } else {
            clientPage = clientRepository.findByTrainerId(trainerId, pageable);
        }

        List<ClientSummaryResponse> content = clientPage.getContent().stream().map(profile -> {
            User user = userRepository.findById(profile.getUserId()).orElse(null);
            return ClientSummaryResponse.builder()
                    .id(profile.getId())
                    .name(user != null ? user.getName() : null)
                    .email(user != null ? user.getEmail() : null)
                    .goal(profile.getGoal())
                    .active(profile.isActive())
                    .build();
        }).collect(Collectors.toList());

        return PagedResponse.<ClientSummaryResponse>builder()
                .content(content)
                .page(clientPage.getNumber())
                .size(clientPage.getSize())
                .totalElements(clientPage.getTotalElements())
                .totalPages(clientPage.getTotalPages())
                .first(clientPage.isFirst())
                .last(clientPage.isLast())
                .build();
    }
}
