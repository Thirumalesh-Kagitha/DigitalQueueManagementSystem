package com.digitalqueue.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DashboardDTO {

    private Long totalUsers;
    private Long totalControllers;
    private Long totalCenters;
    private Long totalAppointments;
    private Long totalTokens;
    private Long activeQueues;
    private Long todayAppointments;
    private Long waitingTokens;
    private Long completedTokens;
}