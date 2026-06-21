package com.digitalqueue.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ReportDTO {

    private LocalDate reportDate;

    private Long totalAppointments;

    private Long completedTokens;

    private Long cancelledAppointments;

    private Long newUsers;

    private Double averageWaitTime;

    private String peakHour;

    private String busiestCenter;
}
