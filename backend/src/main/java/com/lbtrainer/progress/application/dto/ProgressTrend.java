package com.lbtrainer.progress.application.dto;

import java.math.BigDecimal;

public record ProgressTrend(
        String metric,
        BigDecimal firstValue,
        BigDecimal lastValue,
        BigDecimal change,
        double changePercent,
        String trend,
        double weeklyRate
) {}
