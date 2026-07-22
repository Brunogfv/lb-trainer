package com.lbtrainer.workout.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SetResponse {

    private UUID id;
    private UUID workoutSessionId;
    private UUID workoutExerciseId;
    private int setNumber;
    private int reps;
    private BigDecimal weight;
    private Integer rir;
    private BigDecimal rpe;
    private boolean completed;
}
