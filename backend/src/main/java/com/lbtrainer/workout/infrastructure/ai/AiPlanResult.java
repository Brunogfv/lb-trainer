package com.lbtrainer.workout.infrastructure.ai;

import java.util.List;

public record AiPlanResult(
        String name,
        String description,
        List<AiDay> days
) {}
