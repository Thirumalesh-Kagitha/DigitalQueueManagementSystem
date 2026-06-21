package com.digitalqueue.controller;

import com.digitalqueue.entity.Notification;
import com.digitalqueue.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@CrossOrigin("*")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Notification>> getNotifications(
            @PathVariable Long userId) {
        return ResponseEntity.ok(
                notificationService.getNotifications(userId));
    }

    @GetMapping("/unread-count/{userId}")
    public ResponseEntity<Long> getUnreadCount(
            @PathVariable Long userId) {
        return ResponseEntity.ok(
                notificationService.countUnread(userId));
    }

    @PutMapping("/mark-read/{userId}")
    public ResponseEntity<String> markAllRead(
            @PathVariable Long userId) {
        notificationService.markAllRead(userId);
        return ResponseEntity.ok("All notifications marked as read");
    }
}