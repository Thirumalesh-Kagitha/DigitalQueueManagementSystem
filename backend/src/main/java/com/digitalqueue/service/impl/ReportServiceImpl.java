package com.digitalqueue.service.impl;

import com.digitalqueue.dto.ReportDTO;
import com.digitalqueue.repository.AppointmentRepository;
import com.digitalqueue.repository.TokenRepository;
import com.digitalqueue.repository.UserRepository;
import com.digitalqueue.service.ReportService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final AppointmentRepository appointmentRepository;
    private final TokenRepository tokenRepository;
    private final UserRepository userRepository;

    @Override
    public ReportDTO getDailyReport() {
        LocalDate today = LocalDate.now();
        return buildReport(today);
    }

    @Override
    public List<ReportDTO> getWeeklyReport() {
        List<ReportDTO> reports = new ArrayList<>();
        for (int i = 6; i >= 0; i--) {
            reports.add(buildReport(LocalDate.now().minusDays(i)));
        }
        return reports;
    }

    @Override
    public List<ReportDTO> getMonthlyReport() {
        List<ReportDTO> reports = new ArrayList<>();
        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        int daysInMonth = LocalDate.now().lengthOfMonth();
        for (int i = 0; i < daysInMonth; i++) {
            reports.add(buildReport(startOfMonth.plusDays(i)));
        }
        return reports;
    }

    private ReportDTO buildReport(LocalDate date) {
        return ReportDTO.builder()
                .reportDate(date)
                .totalAppointments(
                        appointmentRepository.countByAppointmentDate(date))
                .completedTokens(
                        tokenRepository.countByTokenDate(date))
                .cancelledAppointments(0L)
                .newUsers(0L)
                .averageWaitTime(0.0)
                .build();
    }
}
