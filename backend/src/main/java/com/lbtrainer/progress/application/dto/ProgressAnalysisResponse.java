package com.lbtrainer.progress.application.dto;

import java.util.List;

public record ProgressAnalysisResponse(
        int totalRecords,
        int weeksTracked,
        double adherenceRate,
        List<ProgressTrend> trends,
        List<Recommendation> recommendations
) {}
