package com.digitalqueue.service;

import java.util.List;

import com.digitalqueue.entity.AuditLog;

public interface AuditLogService {

    AuditLog saveLog(
            String action,
            String performedBy);

    List<AuditLog> getAllLogs();
}