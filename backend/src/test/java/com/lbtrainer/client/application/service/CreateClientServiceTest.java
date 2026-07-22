package com.lbtrainer.client.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.application.port.outbound.UserRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.auth.domain.TrainerPlan;
import com.lbtrainer.auth.domain.User;
import com.lbtrainer.auth.domain.UserRole;
import com.lbtrainer.client.application.dto.ClientRequest;
import com.lbtrainer.client.application.dto.ClientResponse;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.client.domain.HealthGoal;
import com.lbtrainer.shared.util.SecurityUtils;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CreateClientServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private ClientRepository clientRepository;
    @Mock
    private PersonalTrainerRepository personalTrainerRepository;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private CreateClientService service;

    @BeforeEach
    void setUp() {
        service = new CreateClientService(userRepository, clientRepository, passwordEncoder, personalTrainerRepository);
    }

    @Test
    void shouldCreateClient() {
        var trainerId = UUID.randomUUID();
        var userId = UUID.randomUUID();
        var profileId = UUID.randomUUID();
        var trainer = new PersonalTrainer();
        trainer.setId(trainerId);
        trainer.setUserId(userId);
        trainer.setCref("CREF-001");
        trainer.setPlan(TrainerPlan.FREE);

        var request = new ClientRequest();
        request.setName("Maria");
        request.setEmail("maria@email.com");
        request.setPhone("11999999999");
        request.setBirthDate(LocalDate.of(1995, 5, 10));
        request.setHeight(BigDecimal.valueOf(1.65));
        request.setWeight(BigDecimal.valueOf(65.0));
        request.setGoal(HealthGoal.WEIGHT_LOSS);

        var savedUser = new User();
        savedUser.setId(userId);
        savedUser.setName("Maria");
        savedUser.setEmail("maria@email.com");
        savedUser.setRole(UserRole.CLIENT);

        var savedProfile = new ClientProfile();
        savedProfile.setId(profileId);
        savedProfile.setUserId(userId);
        savedProfile.setTrainerId(trainerId);
        savedProfile.setGoal(HealthGoal.WEIGHT_LOSS);
        savedProfile.setActive(true);
        savedProfile.setHeight(BigDecimal.valueOf(1.65));
        savedProfile.setWeight(BigDecimal.valueOf(65.0));

        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(personalTrainerRepository.findByUserId(userId)).thenReturn(Optional.of(trainer));
        when(clientRepository.save(any(ClientProfile.class))).thenReturn(savedProfile);

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(userId);

            ClientResponse response = service.execute(request);

            assertThat(response.getName()).isEqualTo("Maria");
            assertThat(response.getGoal()).isEqualTo(HealthGoal.WEIGHT_LOSS);
            verify(userRepository).save(any(User.class));
            verify(clientRepository).save(any(ClientProfile.class));
        }
    }
}
