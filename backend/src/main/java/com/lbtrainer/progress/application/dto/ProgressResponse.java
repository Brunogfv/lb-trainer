package com.lbtrainer.progress.application.dto;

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
public class ProgressResponse {

    private UUID id;
    private UUID clientId;
    private LocalDate date;
    private BigDecimal weight;
    private BigDecimal chest;
    private BigDecimal waist;
    private BigDecimal hip;
    private BigDecimal arm;
    private BigDecimal thigh;
    private String photoUrl;
    private String notes;
    private Instant createdAt;
    private Instant updatedAt;
}
