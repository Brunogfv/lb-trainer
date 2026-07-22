package com.lbtrainer.notification.infrastructure.persistence;

import com.lbtrainer.notification.application.dto.NotificationResponse;
import com.lbtrainer.notification.domain.Notification;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface NotificationMapper {

    NotificationResponse toResponse(Notification notification);
}
