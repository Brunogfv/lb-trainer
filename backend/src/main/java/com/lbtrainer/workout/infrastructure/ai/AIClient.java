package com.lbtrainer.workout.infrastructure.ai;

public interface AIClient {
    AiPlanResult generatePlan(String prompt);
}
