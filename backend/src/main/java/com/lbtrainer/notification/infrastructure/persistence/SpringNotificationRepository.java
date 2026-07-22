package com.lbtrainer.notification.infrastructure.persistence;

import com.lbtrainer.notification.application.port.outbound.NotificationRepository;
import com.lbtrainer.notification.domain.Notification;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SpringNotificationRepository implements NotificationRepository {

    private final NotificationJpaRepository jpaRepository;

    @Override
    public Optional<Notification> findById(UUID id) {
        return jpaRepository.findById(id);
    }

    @Override
    public Notification save(Notification notification) {
        return jpaRepository.save(notification);
    }

    @Override
    public List<Notification> findByUserIdAndReadFalseOrderByCreatedAtDesc(UUID userId) {
        return jpaRepository.findByUserIdAndReadFalseOrderByCreatedAtDesc(userId);
    }

    @Override
    public List<Notification> findByUserIdOrderByCreatedAtDesc(UUID userId) {
        return jpaRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
}
