package com.lbtrainer.progress.application.dto;

public record Recommendation(
        String type,
        String severity,
        String title,
        String description,
        String action
) {}
