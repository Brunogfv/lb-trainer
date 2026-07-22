package com.lbtrainer.notification.application.port.inbound;

import com.lbtrainer.notification.domain.NotificationType;

import java.util.UUID;

public interface SendNotificationUseCase {

    void execute(UUID userId, String title, String message, NotificationType type);
}
