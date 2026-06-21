package com.digitalqueue.controller;

import com.digitalqueue.dto.ReportDTO;
import com.digitalqueue.service.ReportService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@CrossOrigin("*")
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/daily")
    public ResponseEntity<ReportDTO> daily() {
        return ResponseEntity.ok(reportService.getDailyReport());
    }

    @GetMapping("/weekly")
    public ResponseEntity<List<ReportDTO>> weekly() {
        return ResponseEntity.ok(reportService.getWeeklyReport());
    }

    @GetMapping("/monthly")
    public ResponseEntity<List<ReportDTO>> monthly() {
        return ResponseEntity.ok(reportService.getMonthlyReport());
    }
}
