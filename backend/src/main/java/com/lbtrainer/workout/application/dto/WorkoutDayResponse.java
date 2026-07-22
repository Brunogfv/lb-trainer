package com.lbtrainer.workout.application.dto;

import com.lbtrainer.workout.domain.DayOfWeek;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutDayResponse {

    private UUID id;
    private UUID workoutPlanId;
    private DayOfWeek dayOfWeek;
    private String name;
    private String notes;
    private int order;
    private List<WorkoutExerciseResponse> exercises;
}
