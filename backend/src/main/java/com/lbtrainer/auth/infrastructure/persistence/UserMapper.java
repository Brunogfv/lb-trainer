package com.lbtrainer.auth.infrastructure.persistence;

import com.lbtrainer.auth.application.dto.UserResponse;
import com.lbtrainer.auth.domain.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "avatarUrl", ignore = true)
    UserResponse toUserResponse(User user);
}
