package com.digitalqueue.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.digitalqueue.entity.AuditLog;

public interface AuditLogRepository
        extends JpaRepository<AuditLog, Long> {

}