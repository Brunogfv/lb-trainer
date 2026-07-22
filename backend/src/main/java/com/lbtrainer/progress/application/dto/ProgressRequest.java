package com.lbtrainer.progress.application.dto;

import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record ProgressRequest(
        @NotNull UUID clientId,
        @NotNull LocalDate date,
        BigDecimal weight,
        BigDecimal chest,
        BigDecimal waist,
        BigDecimal hip,
        BigDecimal arm,
        BigDecimal thigh,
        String notes
) {}
