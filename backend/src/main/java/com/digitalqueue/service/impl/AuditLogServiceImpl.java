package com.digitalqueue.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.digitalqueue.entity.AuditLog;
import com.digitalqueue.repository.AuditLogRepository;
import com.digitalqueue.service.AuditLogService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuditLogServiceImpl
        implements AuditLogService {

    private final AuditLogRepository auditLogRepository;

    @Override
    public AuditLog saveLog(
            String action,
            String performedBy) {

        AuditLog log =
                AuditLog.builder()
                        .action(action)
                        .performedBy(performedBy)
                        .actionTime(LocalDateTime.now())
                        .build();

        return auditLogRepository.save(log);
    }

    @Override
    public List<AuditLog> getAllLogs() {

        return auditLogRepository.findAll();
    }
}