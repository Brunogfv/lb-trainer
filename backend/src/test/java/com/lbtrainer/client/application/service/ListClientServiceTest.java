package com.lbtrainer.client.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.client.application.dto.ClientSummaryResponse;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.client.domain.HealthGoal;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.util.SecurityUtils;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ListClientServiceTest {

    @Mock
    private ClientRepository clientRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private PersonalTrainerRepository personalTrainerRepository;

    private ListClientService service;

    @BeforeEach
    void setUp() {
        service = new ListClientService(clientRepository, userRepository, personalTrainerRepository);
    }

    @Test
    void shouldListClientsWithoutSearch() {
        var userId = UUID.randomUUID();
        var profileId = UUID.randomUUID();
        var trainerId = UUID.randomUUID();

        var trainer = new PersonalTrainer();
        trainer.setId(trainerId);
        trainer.setUserId(userId);
        when(personalTrainerRepository.findByUserId(userId)).thenReturn(Optional.of(trainer));

        var profile = new ClientProfile();
        profile.setId(profileId);
        profile.setUserId(userId);
        profile.setTrainerId(trainerId);
        profile.setGoal(HealthGoal.GENERAL);
        profile.setActive(true);

        var page = new PageImpl<>(List.of(profile));
        when(clientRepository.findByTrainerId(trainerId, PageRequest.of(0, 10))).thenReturn(page);

        var user = new com.lbtrainer.auth.domain.User();
        user.setId(userId);
        user.setName("Carlos");
        user.setEmail("carlos@email.com");
        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(userId);

            PagedResponse<ClientSummaryResponse> result = service.execute(0, 10, null);

            assertThat(result.getContent()).hasSize(1);
            assertThat(result.getContent().get(0).getName()).isEqualTo("Carlos");
        }
    }

    @Test
    void shouldListClientsWithSearch() {
        var userId = UUID.randomUUID();
        var profileId = UUID.randomUUID();
        var trainerId = UUID.randomUUID();

        var trainer = new PersonalTrainer();
        trainer.setId(trainerId);
        trainer.setUserId(userId);
        when(personalTrainerRepository.findByUserId(userId)).thenReturn(Optional.of(trainer));

        var profile = new ClientProfile();
        profile.setId(profileId);
        profile.setUserId(userId);
        profile.setTrainerId(trainerId);
        profile.setGoal(HealthGoal.HYPERTROPHY);
        profile.setActive(true);

        when(clientRepository.findByTrainerIdAndNameContaining(trainerId, "Carl")).thenReturn(List.of(profile));

        var user = new com.lbtrainer.auth.domain.User();
        user.setId(userId);
        user.setName("Carlos");
        user.setEmail("carlos@email.com");
        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(userId);

            PagedResponse<ClientSummaryResponse> result = service.execute(0, 10, "Carl");

            assertThat(result.getContent()).hasSize(1);
            assertThat(result.getContent().get(0).getName()).isEqualTo("Carlos");
        }
    }
}
