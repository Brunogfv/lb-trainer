package com.lbtrainer.progress.application.dto;

public record FormCheckItem(
        String description,
        boolean passed,
        String correction
) {}
