package com.lbtrainer.progress.application.dto;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record FormAnalysisRequest(
        @NotNull UUID exerciseId,
        UUID clientId,
        String notes
) {}
