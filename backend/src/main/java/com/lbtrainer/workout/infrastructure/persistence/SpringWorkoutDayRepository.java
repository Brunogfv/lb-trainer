package com.lbtrainer.workout.infrastructure.persistence;

import com.lbtrainer.workout.application.port.outbound.WorkoutDayRepository;
import com.lbtrainer.workout.domain.WorkoutDay;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringWorkoutDayRepository implements WorkoutDayRepository {

    private final WorkoutDayJpaRepository jpaRepository;

    @Override
    public Optional<WorkoutDay> findById(UUID id) {
        return jpaRepository.findById(id);
    }
}
