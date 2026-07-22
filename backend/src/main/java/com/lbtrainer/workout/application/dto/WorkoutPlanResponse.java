package com.lbtrainer.workout.application.dto;

import com.lbtrainer.workout.domain.PlanStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutPlanResponse {

    private UUID id;
    private UUID trainerId;
    private UUID clientId;
    private String name;
    private String description;
    private LocalDate startDate;
    private LocalDate endDate;
    private PlanStatus status;
    private Instant createdAt;
    private Instant updatedAt;
    private List<WorkoutDayResponse> days;
}
