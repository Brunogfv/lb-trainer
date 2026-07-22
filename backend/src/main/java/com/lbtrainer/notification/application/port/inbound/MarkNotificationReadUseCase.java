package com.lbtrainer.notification.application.port.inbound;

import java.util.UUID;

public interface MarkNotificationReadUseCase {

    void execute(UUID notificationId);
}
