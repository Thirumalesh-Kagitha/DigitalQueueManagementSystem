package com.digitalqueue.repository;

import com.digitalqueue.entity.Appointment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {

    List<Appointment> findByUser_Id(Long userId);

    List<Appointment> findByCenter_Id(Long centerId);

    Page<Appointment> findByUser_Id(Long userId, Pageable pageable);

    List<Appointment> findByAppointmentDate(LocalDate date);

    Long countByAppointmentDate(LocalDate date);

    Long countByStatus(String status);

    @Query("SELECT a FROM Appointment a WHERE " +
           "(:status IS NULL OR a.status = :status) AND " +
           "(:centerId IS NULL OR a.center.id = :centerId)")
    Page<Appointment> searchAppointments(
            @Param("status") String status,
            @Param("centerId") Long centerId,
            Pageable pageable);
}