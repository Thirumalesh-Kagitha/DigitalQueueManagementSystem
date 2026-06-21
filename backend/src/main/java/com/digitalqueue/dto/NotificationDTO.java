package com.digitalqueue.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class NotificationDTO {

    private Long id;

    private String title;

    private String message;

    private LocalDateTime createdAt;

    private boolean isRead;

    private Long userId;

    private String userName;
}