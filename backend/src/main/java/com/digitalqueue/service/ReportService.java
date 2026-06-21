package com.digitalqueue.service;

import com.digitalqueue.dto.ReportDTO;

import java.util.List;

public interface ReportService {

    ReportDTO getDailyReport();

    List<ReportDTO> getWeeklyReport();

    List<ReportDTO> getMonthlyReport();
}
