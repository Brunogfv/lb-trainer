package com.lbtrainer.notification.application.port.outbound;

import com.lbtrainer.notification.domain.Notification;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface NotificationRepository {

    Optional<Notification> findById(UUID id);

    Notification save(Notification notification);

    List<Notification> findByUserIdAndReadFalseOrderByCreatedAtDesc(UUID userId);

    List<Notification> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
