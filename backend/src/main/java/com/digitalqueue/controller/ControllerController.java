package com.digitalqueue.controller;

import com.digitalqueue.dto.RegisterRequest;
import com.digitalqueue.entity.User;
import com.digitalqueue.service.ControllerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/controllers")
@RequiredArgsConstructor
@CrossOrigin("*")
public class ControllerController {

    private final ControllerService controllerService;

    @GetMapping
    public ResponseEntity<List<User>> getControllers() {
        return ResponseEntity.ok(
                controllerService.getAllControllers());
    }

    @PostMapping
    public ResponseEntity<User> createController(
            @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(
                controllerService.createController(request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteController(
            @PathVariable Long id) {
        controllerService.deleteController(id);
        return ResponseEntity.ok("Controller deleted");
    }
}