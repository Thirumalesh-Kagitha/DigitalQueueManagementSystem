package com.digitalqueue.service.impl;

import com.digitalqueue.entity.Notification;
import com.digitalqueue.entity.User;
import com.digitalqueue.exception.ResourceNotFoundException;
import com.digitalqueue.repository.NotificationRepository;
import com.digitalqueue.repository.UserRepository;
import com.digitalqueue.service.NotificationService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl
        implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    @Override
    public List<Notification> getNotifications(Long userId) {
        return notificationRepository
                .findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Override
    public Notification sendNotification(
            Long userId, String title, String message) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        return notificationRepository.save(
                Notification.builder()
                        .user(user)
                        .title(title)
                        .message(message)
                        .createdAt(LocalDateTime.now())
                        .isRead(false)
                        .build());
    }

    @Override
    public void markAllRead(Long userId) {
        List<Notification> notifications =
                notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
        notifications.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(notifications);
    }

    @Override
    public Long countUnread(Long userId) {
        return notificationRepository
                .findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .filter(n -> !n.isRead())
                .count();
    }
}