package com.lbtrainer.churn.application.dto;

import java.util.List;

public record ChurnAnalysisResponse(
        String riskLevel,
        int score,
        List<ChurnSignal> signals,
        String summary,
        List<String> recommendations
) {
    public record ChurnSignal(
            String name,
            String status,
            int points
    ) {}
}
