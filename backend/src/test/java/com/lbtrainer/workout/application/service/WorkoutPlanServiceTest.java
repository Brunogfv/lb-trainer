package com.lbtrainer.workout.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.util.PaginationUtils;
import com.lbtrainer.shared.util.SecurityUtils;
import com.lbtrainer.workout.application.dto.WorkoutPlanRequest;
import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;
import com.lbtrainer.workout.application.factory.WorkoutPlanFactory;
import com.lbtrainer.workout.application.port.outbound.WorkoutPlanRepository;
import com.lbtrainer.workout.domain.PlanStatus;
import com.lbtrainer.workout.domain.WorkoutPlan;
import com.lbtrainer.workout.infrastructure.persistence.mapper.WorkoutPlanMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WorkoutPlanServiceTest {

    @Mock
    private WorkoutPlanRepository workoutPlanRepository;
    @Mock
    private WorkoutPlanFactory workoutPlanFactory;
    @Mock
    private WorkoutPlanMapper workoutPlanMapper;
    @Mock
    private PersonalTrainerRepository personalTrainerRepository;

    private WorkoutPlanService service;

    @BeforeEach
    void setUp() {
        service = new WorkoutPlanService(workoutPlanRepository, workoutPlanFactory, workoutPlanMapper, personalTrainerRepository);
    }

    @Test
    void shouldCreateWorkoutPlan() {
        var userId = UUID.randomUUID();
        var trainerId = UUID.randomUUID();
        var request = new WorkoutPlanRequest("Plan A", null, LocalDate.now(), LocalDate.now().plusMonths(1), null, null);
        var entity = new WorkoutPlan();
        var saved = createPlan(UUID.randomUUID(), "Plan A");
        var response = createResponse(saved.getId(), "Plan A");

        var trainer = new PersonalTrainer();
        trainer.setId(trainerId);
        trainer.setUserId(userId);
        when(personalTrainerRepository.findByUserId(userId)).thenReturn(Optional.of(trainer));

        when(workoutPlanFactory.createFromRequest(request, trainerId)).thenReturn(entity);
        when(workoutPlanRepository.save(entity)).thenReturn(saved);
        when(workoutPlanMapper.toResponse(saved)).thenReturn(response);

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(userId);

            var result = service.execute(request);

            assertThat(result.getName()).isEqualTo("Plan A");
            verify(workoutPlanRepository).save(entity);
        }
    }

    @Test
    void shouldAssignPlanToClient() {
        var planId = UUID.randomUUID();
        var clientId = UUID.randomUUID();
        var plan = createPlan(planId, "Plan A");
        var response = createResponse(planId, "Plan A");

        when(workoutPlanRepository.findById(planId)).thenReturn(Optional.of(plan));
        when(workoutPlanRepository.save(plan)).thenReturn(plan);
        when(workoutPlanMapper.toResponse(plan)).thenReturn(response);

        var result = service.execute(planId, clientId);

        assertThat(result.getName()).isEqualTo("Plan A");
        assertThat(plan.getClientId()).isEqualTo(clientId);
    }

    @Test
    void shouldGetPlanById() {
        var id = UUID.randomUUID();
        var plan = createPlan(id, "Plan A");
        var response = createResponse(id, "Plan A");

        when(workoutPlanRepository.findById(id)).thenReturn(Optional.of(plan));
        when(workoutPlanMapper.toResponse(plan)).thenReturn(response);

        var result = service.execute(id);

        assertThat(result.getName()).isEqualTo("Plan A");
    }

    @Test
    void shouldThrowWhenPlanNotFound() {
        var id = UUID.randomUUID();
        when(workoutPlanRepository.findById(id)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.execute(id))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("WorkoutPlan");
    }

    @Test
    void shouldListPlansByClient() {
        var clientId = UUID.randomUUID();
        var plan = createPlan(UUID.randomUUID(), "Plan A");
        var page = new PageImpl<>(List.of(plan));
        var pageable = PageRequest.of(0, 10);

        when(workoutPlanRepository.findByClientId(clientId, pageable)).thenReturn(page);
        when(workoutPlanMapper.toResponse(plan)).thenReturn(createResponse(plan.getId(), "Plan A"));

        var result = service.execute(0, 10, null, null, clientId);

        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getName()).isEqualTo("Plan A");
    }

    private WorkoutPlan createPlan(UUID id, String name) {
        var p = new WorkoutPlan();
        p.setId(id);
        p.setName(name);
        p.setTrainerId(UUID.randomUUID());
        p.setClientId(UUID.randomUUID());
        p.setStartDate(LocalDate.now());
        p.setEndDate(LocalDate.now().plusMonths(1));
        p.setStatus(PlanStatus.ACTIVE);
        p.setCreatedAt(Instant.now());
        p.setUpdatedAt(Instant.now());
        return p;
    }

    private WorkoutPlanResponse createResponse(UUID id, String name) {
        return WorkoutPlanResponse.builder()
                .id(id)
                .name(name)
                .status(PlanStatus.ACTIVE)
                .build();
    }
}
