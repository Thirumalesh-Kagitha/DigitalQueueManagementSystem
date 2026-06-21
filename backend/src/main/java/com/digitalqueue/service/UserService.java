package com.digitalqueue.service;

import com.digitalqueue.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface UserService {

    List<User> getAllUsers();

    User getUserById(Long id);

    User updateUser(Long id, User user);

    void deleteUser(Long id);

    Page<User> searchUsers(String keyword, Pageable pageable);

    List<User> getUsersByRole(String role);
}