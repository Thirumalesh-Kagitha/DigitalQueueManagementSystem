package com.digitalqueue.repository;

import com.digitalqueue.entity.Queue;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QueueRepository extends JpaRepository<Queue, Long> {

    List<Queue> findByStatus(String status);

    Long countByStatus(String status);

    List<Queue> findByCenter_Id(Long centerId);
}