package com.digitalqueue.service;

import java.util.List;

import com.digitalqueue.entity.Appointment;

public interface AppointmentService {

    Appointment bookAppointment(Appointment appointment);

    List<Appointment> getAllAppointments();

    Appointment getAppointmentById(Long id);

    List<Appointment> getAppointmentsByUser(Long userId);

    Appointment updateAppointment(Long id, Appointment appointment);

    Appointment approveAppointment(Long id);

    Appointment rejectAppointment(Long id);

    void cancelAppointment(Long id);
}