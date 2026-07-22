package com.lbtrainer.notification.interfaces;

import com.lbtrainer.notification.application.dto.NotificationResponse;
import com.lbtrainer.notification.application.port.inbound.ListNotificationsUseCase;
import com.lbtrainer.notification.application.port.inbound.MarkNotificationReadUseCase;
import com.lbtrainer.notification.application.port.inbound.SendNotificationUseCase;
import com.lbtrainer.notification.domain.NotificationType;
import com.lbtrainer.shared.dto.ApiResponse;
import com.lbtrainer.shared.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final ListNotificationsUseCase listNotificationsUseCase;
    private final MarkNotificationReadUseCase markNotificationReadUseCase;
    private final SendNotificationUseCase sendNotificationUseCase;

    @GetMapping
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> list(
            @RequestParam(defaultValue = "false") boolean unreadOnly) {
        UUID userId = SecurityUtils.getCurrentUserId();
        List<NotificationResponse> response = listNotificationsUseCase.execute(userId, unreadOnly);
        return ResponseEntity.ok(ApiResponse.of(response));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<ApiResponse<Void>> markAsRead(@PathVariable UUID id) {
        markNotificationReadUseCase.execute(id);
        return ResponseEntity.ok(ApiResponse.of(null, "Notification marked as read"));
    }

    @PostMapping("/send")
    public ResponseEntity<ApiResponse<Void>> send(@RequestParam UUID userId,
                                                   @RequestParam String title,
                                                   @RequestParam String message,
                                                   @RequestParam NotificationType type) {
        sendNotificationUseCase.execute(userId, title, message, type);
        return ResponseEntity.ok(ApiResponse.of(null, "Notification sent successfully"));
    }
}
