package com.lbtrainer.workout.infrastructure.persistence.mapper;

import com.lbtrainer.workout.application.dto.WorkoutDayResponse;
import com.lbtrainer.workout.application.dto.WorkoutExerciseResponse;
import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;
import com.lbtrainer.workout.domain.WorkoutDay;
import com.lbtrainer.workout.domain.WorkoutExercise;
import com.lbtrainer.workout.domain.WorkoutPlan;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface WorkoutPlanMapper {

    WorkoutPlanResponse toResponse(WorkoutPlan plan);

    List<WorkoutPlanResponse> toResponseList(List<WorkoutPlan> plans);

    @Mapping(target = "workoutPlanId", source = "workoutPlan.id")
    WorkoutDayResponse toDayResponse(WorkoutDay day);

    List<WorkoutDayResponse> toDayResponseList(List<WorkoutDay> days);

    @Mapping(target = "workoutDayId", source = "workoutDay.id")
    @Mapping(target = "exerciseName", ignore = true)
    WorkoutExerciseResponse toExerciseResponse(WorkoutExercise exercise);

    List<WorkoutExerciseResponse> toExerciseResponseList(List<WorkoutExercise> exercises);
}
