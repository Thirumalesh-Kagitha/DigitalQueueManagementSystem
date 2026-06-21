package com.digitalqueue.service;

import com.digitalqueue.dto.RegisterRequest;
import com.digitalqueue.entity.User;

import java.util.List;

public interface ControllerService {

    List<User> getAllControllers();

    User createController(RegisterRequest request);

    void deleteController(Long id);
}