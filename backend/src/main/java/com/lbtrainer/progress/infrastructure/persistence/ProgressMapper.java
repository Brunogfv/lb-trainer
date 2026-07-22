package com.lbtrainer.progress.infrastructure.persistence;

import com.lbtrainer.progress.application.dto.ProgressRequest;
import com.lbtrainer.progress.application.dto.ProgressResponse;
import com.lbtrainer.progress.domain.ProgressRecord;
import com.lbtrainer.progress.domain.vo.BodyMeasurement;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring", imports = BodyMeasurement.class)
public interface ProgressMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "clientId", ignore = true)
    @Mapping(target = "measurements", expression = "java(new BodyMeasurement(request.chest(), request.waist(), request.hip(), request.arm(), request.thigh()))")
    @Mapping(target = "photoUrl", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    ProgressRecord toEntity(ProgressRequest request);

    @Mapping(target = "chest", source = "measurements.chest")
    @Mapping(target = "waist", source = "measurements.waist")
    @Mapping(target = "hip", source = "measurements.hip")
    @Mapping(target = "arm", source = "measurements.arm")
    @Mapping(target = "thigh", source = "measurements.thigh")
    ProgressResponse toResponse(ProgressRecord record);
}
