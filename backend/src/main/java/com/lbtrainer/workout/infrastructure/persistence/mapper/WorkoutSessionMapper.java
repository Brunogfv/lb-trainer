package com.lbtrainer.workout.infrastructure.persistence.mapper;

import com.lbtrainer.workout.application.dto.SessionResponse;
import com.lbtrainer.workout.application.dto.SetResponse;
import com.lbtrainer.workout.domain.ExerciseSet;
import com.lbtrainer.workout.domain.WorkoutSession;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface WorkoutSessionMapper {

    SessionResponse toResponse(WorkoutSession session);

    List<SessionResponse> toResponseList(List<WorkoutSession> sessions);

    @Mapping(target = "workoutSessionId", source = "workoutSession.id")
    SetResponse toSetResponse(ExerciseSet set);

    List<SetResponse> toSetResponseList(List<ExerciseSet> sets);
}
