package com.lbtrainer.client.application.dto;

import com.lbtrainer.client.domain.HealthGoal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClientSummaryResponse {

    private UUID id;
    private String name;
    private String email;
    private HealthGoal goal;
    private boolean active;
    private LocalDate lastSessionDate;
}
