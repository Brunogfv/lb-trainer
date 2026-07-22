package com.lbtrainer.exercise.application.port.outbound;

import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.Exercise;
import com.lbtrainer.exercise.domain.MuscleGroup;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ExerciseRepository {

    Optional<Exercise> findById(UUID id);

    Exercise save(Exercise exercise);

    Page<Exercise> findAll(Pageable pageable);

    Page<Exercise> findByMuscleGroup(MuscleGroup muscleGroup, Pageable pageable);

    Page<Exercise> findByEquipment(Equipment equipment, Pageable pageable);

    Page<Exercise> findByDifficulty(DifficultyLevel difficulty, Pageable pageable);

    Page<Exercise> findByCreatedByOrIsCustomFalse(UUID createdBy, Pageable pageable);

    void delete(Exercise exercise);

    Optional<Exercise> findByNameIgnoreCase(String name);

    List<Exercise> findAll();
}
