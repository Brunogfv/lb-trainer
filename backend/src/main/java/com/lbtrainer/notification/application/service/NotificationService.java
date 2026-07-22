package com.lbtrainer.notification.application.service;

import com.lbtrainer.notification.application.dto.NotificationResponse;
import com.lbtrainer.notification.application.port.inbound.ListNotificationsUseCase;
import com.lbtrainer.notification.application.port.inbound.MarkNotificationReadUseCase;
import com.lbtrainer.notification.application.port.inbound.SendNotificationUseCase;
import com.lbtrainer.notification.application.port.outbound.NotificationRepository;
import com.lbtrainer.notification.application.port.outbound.NotificationSender;
import com.lbtrainer.notification.domain.Notification;
import com.lbtrainer.notification.domain.NotificationType;
import com.lbtrainer.notification.infrastructure.persistence.NotificationMapper;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService implements SendNotificationUseCase, ListNotificationsUseCase, MarkNotificationReadUseCase {

    private final NotificationRepository notificationRepository;
    private final NotificationSender notificationSender;
    private final NotificationMapper notificationMapper;

    @Override
    public void execute(UUID userId, String title, String message, NotificationType type) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(type);

        notificationRepository.save(notification);

        notificationSender.send(userId.toString(), title, message, type);
    }

    @Override
    public List<NotificationResponse> execute(UUID userId, boolean unreadOnly) {
        List<Notification> notifications;

        if (unreadOnly) {
            notifications = notificationRepository.findByUserIdAndReadFalseOrderByCreatedAtDesc(userId);
        } else {
            notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
        }

        return notifications.stream()
                .map(notificationMapper::toResponse)
                .toList();
    }

    @Override
    public void execute(UUID notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification", "id", notificationId));

        notification.setRead(true);
        notificationRepository.save(notification);
    }
}
