package com.lbtrainer.notification.application.service;

import com.lbtrainer.notification.application.dto.NotificationResponse;
import com.lbtrainer.notification.application.port.outbound.NotificationRepository;
import com.lbtrainer.notification.application.port.outbound.NotificationSender;
import com.lbtrainer.notification.domain.Notification;
import com.lbtrainer.notification.domain.NotificationType;
import com.lbtrainer.notification.infrastructure.persistence.NotificationMapper;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NotificationServiceTest {

    @Mock
    private NotificationRepository notificationRepository;
    @Mock
    private NotificationSender notificationSender;
    @Mock
    private NotificationMapper notificationMapper;

    private NotificationService service;

    @BeforeEach
    void setUp() {
        service = new NotificationService(notificationRepository, notificationSender, notificationMapper);
    }

    @Test
    void shouldSendNotification() {
        var userId = UUID.randomUUID();
        var title = "Test Title";
        var message = "Test Message";
        var type = NotificationType.SYSTEM;

        service.execute(userId, title, message, type);

        verify(notificationRepository).save(any(Notification.class));
        verify(notificationSender).send(userId.toString(), title, message, type);
    }

    @Test
    void shouldListAllNotifications() {
        var userId = UUID.randomUUID();
        var notification = createNotification(userId);
        var response = createResponse(notification);

        when(notificationRepository.findByUserIdOrderByCreatedAtDesc(userId))
                .thenReturn(List.of(notification));
        when(notificationMapper.toResponse(notification)).thenReturn(response);

        var result = service.execute(userId, false);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getTitle()).isEqualTo("Test");
    }

    @Test
    void shouldListUnreadNotifications() {
        var userId = UUID.randomUUID();
        var notification = createNotification(userId);
        var response = createResponse(notification);

        when(notificationRepository.findByUserIdAndReadFalseOrderByCreatedAtDesc(userId))
                .thenReturn(List.of(notification));
        when(notificationMapper.toResponse(notification)).thenReturn(response);

        var result = service.execute(userId, true);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getTitle()).isEqualTo("Test");
    }

    @Test
    void shouldMarkNotificationAsRead() {
        var notificationId = UUID.randomUUID();
        var notification = createNotification(UUID.randomUUID());

        when(notificationRepository.findById(notificationId)).thenReturn(Optional.of(notification));

        service.execute(notificationId);

        assertThat(notification.isRead()).isTrue();
        verify(notificationRepository).save(notification);
    }

    @Test
    void shouldThrowWhenNotificationNotFound() {
        var notificationId = UUID.randomUUID();

        when(notificationRepository.findById(notificationId)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.execute(notificationId))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("Notification");
    }

    private Notification createNotification(UUID userId) {
        var n = new Notification();
        n.setId(UUID.randomUUID());
        n.setUserId(userId);
        n.setTitle("Test");
        n.setMessage("Message");
        n.setType(NotificationType.SYSTEM);
        n.setRead(false);
        n.setCreatedAt(Instant.now());
        return n;
    }

    private NotificationResponse createResponse(Notification notification) {
        return NotificationResponse.builder()
                .id(notification.getId())
                .userId(notification.getUserId())
                .title(notification.getTitle())
                .message(notification.getMessage())
                .type(notification.getType())
                .read(notification.isRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}
