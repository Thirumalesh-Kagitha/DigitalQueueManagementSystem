package com.digitalqueue.service.impl;

import java.time.LocalDateTime;
import java.util.Locale;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.stereotype.Service;

import com.digitalqueue.dto.JwtResponse;
import com.digitalqueue.dto.LoginRequest;
import com.digitalqueue.dto.RegisterRequest;

import com.digitalqueue.entity.Role;
import com.digitalqueue.entity.User;

import com.digitalqueue.repository.RoleRepository;
import com.digitalqueue.repository.UserRepository;

import com.digitalqueue.security.JwtUtil;

import com.digitalqueue.service.AuthService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl
        implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Override
    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(
                request.getEmail())) {

            throw new RuntimeException(
                    "Email already exists");
        }

        Role role = roleRepository
                .findByRoleName(
                        request.getRole().toUpperCase(Locale.ROOT))
                .orElseThrow(() ->
                        new RuntimeException("Role not found"));

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(
                        encoder.encode(
                                request.getPassword()))
                .phone(request.getPhone())
                .role(role)
                .createdAt(LocalDateTime.now())
                .build();

        userRepository.save(user);

        return "User Registered Successfully";
    }

    @Override
    public JwtResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()));

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow();

        String token =
                jwtUtil.generateToken(
                        user.getEmail());

        return new JwtResponse(
                token,
                user.getEmail(),
                user.getRole().getRoleName(),
                user.getId(),
                user.getFullName());
    }
}