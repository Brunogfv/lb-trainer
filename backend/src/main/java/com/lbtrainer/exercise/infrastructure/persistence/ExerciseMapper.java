package com.lbtrainer.exercise.infrastructure.persistence;

import com.lbtrainer.exercise.application.dto.ExerciseRequest;
import com.lbtrainer.exercise.application.dto.ExerciseResponse;
import com.lbtrainer.exercise.domain.Exercise;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ExerciseMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "custom", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Exercise toEntity(ExerciseRequest request);

    ExerciseResponse toResponse(Exercise exercise);
}
