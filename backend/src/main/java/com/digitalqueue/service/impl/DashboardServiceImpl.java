package com.digitalqueue.service.impl;

import com.digitalqueue.dto.DashboardDTO;
import com.digitalqueue.repository.*;
import com.digitalqueue.service.DashboardService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl
        implements DashboardService {

    private final UserRepository userRepository;
    private final CenterRepository centerRepository;
    private final AppointmentRepository appointmentRepository;
    private final TokenRepository tokenRepository;
    private final QueueRepository queueRepository;

    @Override
    public DashboardDTO getDashboardStats() {
        return DashboardDTO.builder()
                .totalUsers(userRepository.countByRole_RoleName("USER"))
                .totalControllers(userRepository.countByRole_RoleName("CONTROLLER"))
                .totalCenters(centerRepository.count())
                .totalAppointments(appointmentRepository.count())
                .totalTokens(tokenRepository.count())
                .activeQueues(queueRepository.countByStatus("ACTIVE"))
                .todayAppointments(appointmentRepository.countByAppointmentDate(LocalDate.now()))
                .waitingTokens(tokenRepository.countByStatus("WAITING"))
                .completedTokens(tokenRepository.countByStatus("COMPLETED"))
                .build();
    }

    @Override
    public DashboardDTO getControllerDashboard(Long centerId) {
        return DashboardDTO.builder()
                .waitingTokens((long) tokenRepository
                        .findByCenterIdAndStatus(centerId, "WAITING").size())
                .completedTokens((long) tokenRepository
                        .findByCenterIdAndStatus(centerId, "COMPLETED").size())
                .build();
    }
}