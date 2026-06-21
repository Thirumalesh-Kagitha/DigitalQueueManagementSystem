package com.digitalqueue.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.digitalqueue.entity.AuditLog;
import com.digitalqueue.service.AuditLogService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auditlogs")
@RequiredArgsConstructor
public class AuditLogController {

    private final AuditLogService auditLogService;

    @GetMapping
    public ResponseEntity<List<AuditLog>>
    getLogs() {

        return ResponseEntity.ok(
                auditLogService.getAllLogs());
    }
}