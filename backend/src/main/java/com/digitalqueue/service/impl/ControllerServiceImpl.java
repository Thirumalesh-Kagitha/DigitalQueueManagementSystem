package com.digitalqueue.service.impl;

import com.digitalqueue.dto.RegisterRequest;
import com.digitalqueue.entity.Role;
import com.digitalqueue.entity.User;
import com.digitalqueue.exception.ResourceNotFoundException;
import com.digitalqueue.repository.ControllerRepository;
import com.digitalqueue.repository.RoleRepository;
import com.digitalqueue.service.ControllerService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ControllerServiceImpl implements ControllerService {

    private final ControllerRepository controllerRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public List<User> getAllControllers() {
        return controllerRepository.findByRoleRoleName("CONTROLLER");
    }

    @Override
    public User createController(RegisterRequest request) {
        Role role = roleRepository.findByRoleName("CONTROLLER")
                .orElseThrow(() -> new ResourceNotFoundException("Role CONTROLLER not found"));

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(role)
                .createdAt(LocalDateTime.now())
                .build();

        return controllerRepository.save(user);
    }

    @Override
    public void deleteController(Long id) {
        controllerRepository.deleteById(id);
    }
}