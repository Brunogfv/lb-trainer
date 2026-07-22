package com.lbtrainer.exercise.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.auth.domain.TrainerPlan;
import com.lbtrainer.exercise.application.dto.ExerciseRequest;
import com.lbtrainer.exercise.application.dto.ExerciseResponse;
import com.lbtrainer.exercise.application.port.outbound.ExerciseRepository;
import com.lbtrainer.exercise.domain.*;
import com.lbtrainer.exercise.infrastructure.persistence.ExerciseMapper;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.util.SecurityUtils;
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
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ExerciseServiceTest {

    @Mock
    private ExerciseRepository exerciseRepository;
    @Mock
    private ExerciseMapper exerciseMapper;
    @Mock
    private PersonalTrainerRepository personalTrainerRepository;

    private ExerciseService service;

    @BeforeEach
    void setUp() {
        service = new ExerciseService(exerciseRepository, exerciseMapper, personalTrainerRepository);
    }

    @Test
    void shouldCreateExercise() {
        var userId = UUID.randomUUID();
        var createdBy = UUID.randomUUID();
        var request = new ExerciseRequest("Supino", "Description", MuscleGroup.CHEST, Equipment.BARBELL, DifficultyLevel.INTERMEDIATE, null, null);
        var entity = new Exercise();
        var saved = createExercise(UUID.randomUUID(), "Supino");
        var response = createResponse(saved.getId(), "Supino");
        var trainer = createTrainer(userId, createdBy);

        when(exerciseMapper.toEntity(request)).thenReturn(entity);
        when(personalTrainerRepository.findByUserId(userId)).thenReturn(Optional.of(trainer));
        when(exerciseRepository.save(entity)).thenReturn(saved);
        when(exerciseMapper.toResponse(saved)).thenReturn(response);

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(userId);

            var result = service.execute(request);

            assertThat(result.getName()).isEqualTo("Supino");
            verify(exerciseRepository).save(entity);
        }
    }

    @Test
    void shouldUpdateExercise() {
        var id = UUID.randomUUID();
        var existing = createExercise(id, "Old Name");
        var request = new ExerciseRequest("New Name", "New Desc", MuscleGroup.BACK, Equipment.DUMBBELL, DifficultyLevel.BEGINNER, null, null);
        var response = createResponse(id, "New Name");

        when(exerciseRepository.findById(id)).thenReturn(Optional.of(existing));
        when(exerciseRepository.save(existing)).thenReturn(existing);
        when(exerciseMapper.toResponse(existing)).thenReturn(response);

        var result = service.execute(id, request);

        assertThat(result.getName()).isEqualTo("New Name");
    }

    @Test
    void shouldThrowWhenUpdatingNonExistent() {
        var id = UUID.randomUUID();
        var request = new ExerciseRequest("Name", null, MuscleGroup.CHEST, Equipment.BODYWEIGHT, DifficultyLevel.BEGINNER, null, null);

        when(exerciseRepository.findById(id)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.execute(id, request))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("Exercise");
    }

    @Test
    void shouldGetExerciseById() {
        var id = UUID.randomUUID();
        var exercise = createExercise(id, "Supino");
        var response = createResponse(id, "Supino");

        when(exerciseRepository.findById(id)).thenReturn(Optional.of(exercise));
        when(exerciseMapper.toResponse(exercise)).thenReturn(response);

        var result = service.getById(id);

        assertThat(result.getName()).isEqualTo("Supino");
    }

    @Test
    void shouldThrowWhenExerciseNotFound() {
        var id = UUID.randomUUID();
        when(exerciseRepository.findById(id)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getById(id))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void shouldListExercises() {
        var userId = UUID.randomUUID();
        var createdBy = UUID.randomUUID();
        var trainer = createTrainer(userId, createdBy);
        var pageable = PageRequest.of(0, 10);
        var exercise = createExercise(UUID.randomUUID(), "Supino");
        var page = new PageImpl<>(List.of(exercise));

        when(personalTrainerRepository.findByUserId(userId)).thenReturn(Optional.of(trainer));
        when(exerciseRepository.findByCreatedByOrIsCustomFalse(createdBy, pageable)).thenReturn(page);
        when(exerciseMapper.toResponse(exercise)).thenReturn(createResponse(exercise.getId(), "Supino"));

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(userId);

            PagedResponse<ExerciseResponse> result = service.execute(0, 10, null, null, null);

            assertThat(result.getContent()).hasSize(1);
        }
    }

    @Test
    void shouldListExercisesByMuscleGroup() {
        var userId = UUID.randomUUID();
        var pageable = PageRequest.of(0, 10);
        var exercise = createExercise(UUID.randomUUID(), "Supino");
        var page = new PageImpl<>(List.of(exercise));

        when(personalTrainerRepository.findByUserId(userId)).thenReturn(Optional.of(createTrainer(userId, UUID.randomUUID())));
        when(exerciseRepository.findByMuscleGroup(MuscleGroup.CHEST, pageable)).thenReturn(page);
        when(exerciseMapper.toResponse(exercise)).thenReturn(createResponse(exercise.getId(), "Supino"));

        try (var securityUtils = mockStatic(SecurityUtils.class)) {
            securityUtils.when(SecurityUtils::getCurrentUserId).thenReturn(userId);

            PagedResponse<ExerciseResponse> result = service.execute(0, 10, MuscleGroup.CHEST, null, null);

            assertThat(result.getContent()).hasSize(1);
        }
    }

    @Test
    void shouldDeleteExercise() {
        var id = UUID.randomUUID();
        var exercise = createExercise(id, "Supino");

        when(exerciseRepository.findById(id)).thenReturn(Optional.of(exercise));

        service.deleteById(id);

        verify(exerciseRepository).delete(exercise);
    }

    @Test
    void shouldThrowWhenDeletingNonExistent() {
        var id = UUID.randomUUID();
        when(exerciseRepository.findById(id)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.deleteById(id))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    private PersonalTrainer createTrainer(UUID userId, UUID trainerId) {
        var t = new PersonalTrainer();
        t.setId(trainerId);
        t.setUserId(userId);
        t.setCref("CREF-001");
        t.setPlan(TrainerPlan.FREE);
        return t;
    }

    private Exercise createExercise(UUID id, String name) {
        var e = new Exercise();
        e.setId(id);
        e.setName(name);
        e.setMuscleGroup(MuscleGroup.CHEST);
        e.setEquipment(Equipment.BARBELL);
        e.setDifficulty(DifficultyLevel.INTERMEDIATE);
        e.setActive(true);
        e.setCreatedAt(Instant.now());
        e.setUpdatedAt(Instant.now());
        return e;
    }

    private ExerciseResponse createResponse(UUID id, String name) {
        return ExerciseResponse.builder()
                .id(id)
                .name(name)
                .muscleGroup(MuscleGroup.CHEST)
                .equipment(Equipment.BARBELL)
                .difficulty(DifficultyLevel.INTERMEDIATE)
                .active(true)
                .build();
    }
}
