package com.digitalqueue.controller;

import com.digitalqueue.entity.Appointment;
import com.digitalqueue.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<Appointment> bookAppointment(
            @Valid @RequestBody Appointment appointment) {
        return ResponseEntity.ok(
                appointmentService.bookAppointment(appointment));
    }

    @GetMapping
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(
                appointmentService.getAllAppointments());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getAppointment(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                appointmentService.getAppointmentById(id));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Appointment>> getUserAppointments(
            @PathVariable Long userId) {
        return ResponseEntity.ok(
                appointmentService.getAppointmentsByUser(userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Appointment> updateAppointment(
            @PathVariable Long id,
            @RequestBody Appointment appointment) {
        return ResponseEntity.ok(
                appointmentService.updateAppointment(id, appointment));
    }

    @PutMapping("/approve/{id}")
    public ResponseEntity<Appointment> approveAppointment(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                appointmentService.approveAppointment(id));
    }

    @PutMapping("/reject/{id}")
    public ResponseEntity<Appointment> rejectAppointment(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                appointmentService.rejectAppointment(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> cancelAppointment(
            @PathVariable Long id) {
        appointmentService.cancelAppointment(id);
        return ResponseEntity.ok("Appointment Cancelled");
    }
}