package com.lbtrainer.workout.application.factory;

import com.lbtrainer.workout.application.dto.WorkoutDayRequest;
import com.lbtrainer.workout.application.dto.WorkoutExerciseRequest;
import com.lbtrainer.workout.application.dto.WorkoutPlanRequest;
import com.lbtrainer.workout.domain.PlanStatus;
import com.lbtrainer.workout.domain.WorkoutDay;
import com.lbtrainer.workout.domain.WorkoutExercise;
import com.lbtrainer.workout.domain.WorkoutPlan;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Component
public class WorkoutPlanFactory {

    public WorkoutPlan createFromRequest(WorkoutPlanRequest request, UUID trainerId) {
        WorkoutPlan plan = new WorkoutPlan();
        plan.setTrainerId(trainerId);
        plan.setClientId(request.clientId());
        plan.setName(request.name());
        plan.setDescription(request.description());
        plan.setStartDate(request.startDate());
        plan.setEndDate(request.endDate());
        plan.setStatus(PlanStatus.ACTIVE);

        if (request.days() != null) {
            List<WorkoutDay> days = new ArrayList<>();
            for (WorkoutDayRequest dayRequest : request.days()) {
                days.add(createWorkoutDay(dayRequest, plan));
            }
            plan.setDays(days);
        }

        return plan;
    }

    private WorkoutDay createWorkoutDay(WorkoutDayRequest request, WorkoutPlan plan) {
        WorkoutDay day = new WorkoutDay();
        day.setDayOfWeek(request.dayOfWeek());
        day.setName(request.name());
        day.setNotes(request.notes());
        day.setOrder(request.order());
        day.setWorkoutPlan(plan);

        if (request.exercises() != null) {
            List<WorkoutExercise> exercises = new ArrayList<>();
            for (WorkoutExerciseRequest exRequest : request.exercises()) {
                exercises.add(createWorkoutExercise(exRequest, day));
            }
            day.setExercises(exercises);
        }

        return day;
    }

    private WorkoutExercise createWorkoutExercise(WorkoutExerciseRequest request, WorkoutDay day) {
        WorkoutExercise exercise = new WorkoutExercise();
        exercise.setExerciseId(request.exerciseId());
        exercise.setSets(request.sets());
        exercise.setReps(request.reps());
        exercise.setRestTime(request.restTime());
        exercise.setOrder(request.order());
        exercise.setNotes(request.notes());
        exercise.setWorkoutDay(day);
        return exercise;
    }
}
