package com.digitalqueue.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.digitalqueue.entity.Appointment;
import com.digitalqueue.exception.ResourceNotFoundException;
import com.digitalqueue.repository.AppointmentRepository;
import com.digitalqueue.service.AppointmentService;
import com.digitalqueue.service.NotificationService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AppointmentServiceImpl
        implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final NotificationService notificationService;

    @Override
    public Appointment bookAppointment(Appointment appointment) {

        appointment.setStatus("BOOKED");
        Appointment saved = appointmentRepository.save(appointment);

        notificationService.sendNotification(
                saved.getUser().getId(),
                "Appointment Booked",
                "Your appointment at " + saved.getCenter().getCenterName() +
                " on " + saved.getAppointmentDate() + " at " +
                saved.getAppointmentTime() + " has been booked.");

        return saved;
    }

    @Override
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    @Override
    public Appointment getAppointmentById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Appointment not found with id: " + id));
    }

    @Override
    public List<Appointment> getAppointmentsByUser(Long userId) {
        return appointmentRepository.findByUser_Id(userId);
    }

    @Override
    public Appointment updateAppointment(Long id, Appointment appointment) {

        Appointment existing = getAppointmentById(id);
        existing.setAppointmentDate(appointment.getAppointmentDate());
        existing.setAppointmentTime(appointment.getAppointmentTime());
        return appointmentRepository.save(existing);
    }

    @Override
    public Appointment approveAppointment(Long id) {

        Appointment appointment = getAppointmentById(id);
        appointment.setStatus("APPROVED");
        Appointment saved = appointmentRepository.save(appointment);

        notificationService.sendNotification(
                saved.getUser().getId(),
                "Appointment Approved",
                "Your appointment on " + saved.getAppointmentDate() + " has been approved!");

        return saved;
    }

    @Override
    public Appointment rejectAppointment(Long id) {

        Appointment appointment = getAppointmentById(id);
        appointment.setStatus("REJECTED");
        Appointment saved = appointmentRepository.save(appointment);

        notificationService.sendNotification(
                saved.getUser().getId(),
                "Appointment Rejected",
                "Your appointment on " + saved.getAppointmentDate() + " has been rejected.");

        return saved;
    }

    @Override
    public void cancelAppointment(Long id) {
        Appointment appointment = getAppointmentById(id);
        appointment.setStatus("CANCELLED");
        appointmentRepository.save(appointment);
    }
}