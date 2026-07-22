package com.lbtrainer.progress.application.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;

import java.util.List;

public record FormAnalysisResponse(
        int overallScore,
        String exerciseName,
        String summary,
        List<FormCheckItem> checks,
        List<String> cues,
        String imageUrl
) {}
