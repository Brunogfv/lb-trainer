package com.lbtrainer.notification.infrastructure.push;

import com.lbtrainer.notification.application.port.outbound.NotificationSender;
import com.lbtrainer.notification.domain.NotificationType;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class FcmNotificationSender implements NotificationSender {

    @Override
    public void send(String userId, String title, String message, NotificationType type) {
        log.info("FCM notification sent to user={} | title='{}' | type={} | message='{}'",
                userId, title, type, message);
    }
}
