package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.application.port.outbound.ExerciseSetRepository;
import com.lbtrainer.workout.domain.ExerciseSet;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringExerciseSetRepository implements ExerciseSetRepository {

    private final ExerciseSetJpaRepository jpaRepository;

    @Override
    public Optional<ExerciseSet> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public ExerciseSet save(ExerciseSet exerciseSet) {
        return jpaRepository.save(exerciseSet);
    }
}
