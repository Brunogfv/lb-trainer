package com.lbtrainer.exercise.infrastructure.persistence;

import com.lbtrainer.exercise.application.port.outbound.ExerciseRepository;
import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.Exercise;
import com.lbtrainer.exercise.domain.MuscleGroup;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringExerciseRepository implements ExerciseRepository {

    private final ExerciseJpaRepository jpaRepository;

    @Override
    public Optional<Exercise> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public Exercise save(Exercise exercise) {
        return jpaRepository.save(exercise);
    }

    @Override
    public Page<Exercise> findAll(Pageable pageable) {
        return jpaRepository.findAll(pageable);
    }

    @Override
    public Page<Exercise> findByMuscleGroup(MuscleGroup muscleGroup, Pageable pageable) {
        return jpaRepository.findByMuscleGroup(muscleGroup, pageable);
    }

    @Override
    public Page<Exercise> findByEquipment(Equipment equipment, Pageable pageable) {
        return jpaRepository.findByEquipment(equipment, pageable);
    }

    @Override
    public Page<Exercise> findByDifficulty(DifficultyLevel difficulty, Pageable pageable) {
        return jpaRepository.findByDifficulty(difficulty, pageable);
    }

    @Override
    public Page<Exercise> findByCreatedByOrIsCustomFalse(UUID createdBy, Pageable pageable) {
        return jpaRepository.findByCreatedByOrIsCustomFalse(createdBy, pageable);
    }

    @Override
    public void delete(Exercise exercise) {
        jpaRepository.delete(exercise);
    }

    @Override
    public Optional<Exercise> findByNameIgnoreCase(String name) {
        return jpaRepository.findByNameIgnoreCase(name);
    }

    @Override
    public List<Exercise> findAll() {
        return jpaRepository.findAll();
    }
}
