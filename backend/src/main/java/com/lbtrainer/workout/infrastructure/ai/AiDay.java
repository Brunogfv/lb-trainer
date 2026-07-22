package com.lbtrainer.workout.infrastructure.ai;

import java.util.List;

public record AiDay(
        String dayOfWeek,
        String name,
        List<AiExercise> exercises
) {}
