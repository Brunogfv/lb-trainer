package com.lbtrainer.exercise.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.exercise.application.dto.ExerciseRequest;
import com.lbtrainer.exercise.application.dto.ExerciseResponse;
import com.lbtrainer.exercise.application.port.inbound.CreateExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.DeleteExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.GetExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.ListExerciseUseCase;
import com.lbtrainer.exercise.application.port.inbound.UpdateExerciseUseCase;
import com.lbtrainer.exercise.application.port.outbound.ExerciseRepository;
import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.Exercise;
import com.lbtrainer.exercise.domain.MuscleGroup;
import com.lbtrainer.exercise.infrastructure.persistence.ExerciseMapper;
import com.lbtrainer.shared.dto.PagedResponse;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.util.PaginationUtils;
import com.lbtrainer.shared.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ExerciseService implements CreateExerciseUseCase, UpdateExerciseUseCase, ListExerciseUseCase, GetExerciseUseCase, DeleteExerciseUseCase {

    private final ExerciseRepository exerciseRepository;
    private final ExerciseMapper exerciseMapper;
    private final PersonalTrainerRepository personalTrainerRepository;

    @Override
    @Transactional
    public ExerciseResponse execute(ExerciseRequest request) {
        Exercise exercise = exerciseMapper.toEntity(request);
        exercise.setCustom(true);
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("PersonalTrainer", "userId", currentUserId));
        exercise.setCreatedBy(trainer.getId());
        exercise = exerciseRepository.save(exercise);
        return exerciseMapper.toResponse(exercise);
    }

    @Override
    @Transactional
    public ExerciseResponse execute(UUID id, ExerciseRequest request) {
        Exercise exercise = exerciseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exercise", "id", id));

        exercise.setName(request.name());
        exercise.setDescription(request.description());
        exercise.setMuscleGroup(request.muscleGroup());
        exercise.setEquipment(request.equipment());
        exercise.setDifficulty(request.difficulty());
        exercise.setVideoUrl(request.videoUrl());
        exercise.setImageUrl(request.imageUrl());
        exercise = exerciseRepository.save(exercise);
        return exerciseMapper.toResponse(exercise);
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<ExerciseResponse> execute(int page, int size, MuscleGroup muscleGroup, Equipment equipment, DifficultyLevel difficulty) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("PersonalTrainer", "userId", currentUserId));
        UUID trainerId = trainer.getId();
        Pageable pageable = PageRequest.of(page, size);

        Page<Exercise> exercisePage;
        if (muscleGroup != null) {
            exercisePage = exerciseRepository.findByMuscleGroup(muscleGroup, pageable);
        } else if (equipment != null) {
            exercisePage = exerciseRepository.findByEquipment(equipment, pageable);
        } else if (difficulty != null) {
            exercisePage = exerciseRepository.findByDifficulty(difficulty, pageable);
        } else {
            exercisePage = exerciseRepository.findByCreatedByOrIsCustomFalse(trainerId, pageable);
        }

        return PaginationUtils.toPagedResponse(exercisePage, exerciseMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public ExerciseResponse getById(UUID id) {
        Exercise exercise = exerciseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exercise", "id", id));
        return exerciseMapper.toResponse(exercise);
    }

    @Override
    @Transactional
    public void deleteById(UUID id) {
        Exercise exercise = exerciseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exercise", "id", id));
        exerciseRepository.delete(exercise);
    }
}
