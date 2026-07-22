package com.lbtrainer.workout.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutExerciseResponse {

    private UUID id;
    private UUID workoutDayId;
    private UUID exerciseId;
    private String exerciseName;
    private int sets;
    private int reps;
    private int restTime;
    private int order;
    private String notes;
}
