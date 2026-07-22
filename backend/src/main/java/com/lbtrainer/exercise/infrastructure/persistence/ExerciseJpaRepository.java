package com.lbtrainer.exercise.infrastructure.persistence;

import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.Exercise;
import com.lbtrainer.exercise.domain.MuscleGroup;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ExerciseJpaRepository extends JpaRepository<Exercise, UUID> {

    Page<Exercise> findByMuscleGroup(MuscleGroup muscleGroup, Pageable pageable);

    Page<Exercise> findByEquipment(Equipment equipment, Pageable pageable);

    Page<Exercise> findByDifficulty(DifficultyLevel difficulty, Pageable pageable);

    Page<Exercise> findByCreatedByOrIsCustomFalse(UUID createdBy, Pageable pageable);

    Optional<Exercise> findByNameIgnoreCase(String name);
}
