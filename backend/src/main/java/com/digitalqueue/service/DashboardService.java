package com.digitalqueue.service;

import com.digitalqueue.dto.DashboardDTO;

public interface DashboardService {

    DashboardDTO getDashboardStats();

    DashboardDTO getControllerDashboard(Long centerId);
}