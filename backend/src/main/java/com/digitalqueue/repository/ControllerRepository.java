package com.digitalqueue.repository;

import com.digitalqueue.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ControllerRepository
        extends JpaRepository<User, Long> {

    List<User> findByRoleRoleName(String roleName);

}