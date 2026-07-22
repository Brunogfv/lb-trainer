package com.lbtrainer.notification.application.port.outbound;

import com.lbtrainer.notification.domain.NotificationType;

public interface NotificationSender {

    void send(String userId, String title, String message, NotificationType type);
}
