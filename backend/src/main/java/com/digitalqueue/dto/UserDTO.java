package com.digitalqueue.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserDTO {

    private Long id;

    private String fullName;

    private String email;

    private String phone;

    private String roleName;

    private LocalDateTime createdAt;
}
