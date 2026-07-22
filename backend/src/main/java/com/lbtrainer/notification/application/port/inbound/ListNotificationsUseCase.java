package com.lbtrainer.notification.application.port.inbound;

import com.lbtrainer.notification.application.dto.NotificationResponse;

import java.util.List;
import java.util.UUID;

public interface ListNotificationsUseCase {

    List<NotificationResponse> execute(UUID userId, boolean unreadOnly);
}
