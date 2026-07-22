package com.lbtrainer.client.infrastructure.persistence;

import com.lbtrainer.auth.domain.User;
import com.lbtrainer.client.application.dto.ClientRequest;
import com.lbtrainer.client.application.dto.ClientResponse;
import com.lbtrainer.client.application.dto.ClientSummaryResponse;
import com.lbtrainer.client.domain.ClientProfile;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ClientMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "userId", ignore = true)
    @Mapping(target = "trainerId", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    ClientProfile toEntity(ClientRequest request);

    @Mapping(target = "id", source = "profile.id")
    @Mapping(target = "name", source = "user.name")
    @Mapping(target = "email", source = "user.email")
    @Mapping(target = "phone", source = "user.phone")
    @Mapping(target = "active", source = "profile.active")
    @Mapping(target = "createdAt", source = "profile.createdAt")
    @Mapping(target = "updatedAt", source = "profile.updatedAt")
    ClientResponse toResponse(ClientProfile profile, User user);

    @Mapping(target = "id", source = "profile.id")
    @Mapping(target = "name", source = "user.name")
    @Mapping(target = "email", source = "user.email")
    @Mapping(target = "active", source = "profile.active")
    @Mapping(target = "lastSessionDate", ignore = true)
    ClientSummaryResponse toSummary(ClientProfile profile, User user);
}
