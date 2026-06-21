package com.digitalqueue.service;

import com.digitalqueue.dto.JwtResponse;
import com.digitalqueue.dto.LoginRequest;
import com.digitalqueue.dto.RegisterRequest;

public interface AuthService {

    String register(RegisterRequest request);

    JwtResponse login(LoginRequest request);
}