package com.lbtrainer.client.application.dto;

import com.lbtrainer.client.domain.HealthGoal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClientResponse {

    private UUID id;
    private UUID trainerId;
    private UUID userId;
    private String name;
    private String email;
    private String phone;
    private LocalDate birthDate;
    private String gender;
    private BigDecimal height;
    private BigDecimal weight;
    private HealthGoal goal;
    private String healthNotes;
    private boolean active;
    private Instant createdAt;
    private Instant updatedAt;
}
