package com.digitalqueue.controller;

import com.digitalqueue.dto.DashboardDTO;
import com.digitalqueue.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@CrossOrigin("*")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/admin")
    public ResponseEntity<DashboardDTO> adminDashboard() {
        return ResponseEntity.ok(
                dashboardService.getDashboardStats());
    }

    @GetMapping("/controller/{centerId}")
    public ResponseEntity<DashboardDTO> controllerDashboard(
            @PathVariable Long centerId) {
        return ResponseEntity.ok(
                dashboardService.getControllerDashboard(centerId));
    }
}