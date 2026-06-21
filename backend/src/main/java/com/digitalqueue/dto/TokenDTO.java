package com.digitalqueue.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class TokenDTO {

    private Long id;

    private Integer tokenNumber;

    private Integer queuePosition;

    private Integer estimatedWaitTime;

    private String status;

    private LocalDate tokenDate;

    private Long userId;

    private Long centerId;

    private String centerName;

    private String userName;
}