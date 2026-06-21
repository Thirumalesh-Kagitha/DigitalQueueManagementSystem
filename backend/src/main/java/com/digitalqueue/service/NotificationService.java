package com.digitalqueue.service;

import com.digitalqueue.entity.Notification;

import java.util.List;

public interface NotificationService {

    List<Notification> getNotifications(Long userId);

    Notification sendNotification(Long userId, String title, String message);

    void markAllRead(Long userId);

    Long countUnread(Long userId);
}