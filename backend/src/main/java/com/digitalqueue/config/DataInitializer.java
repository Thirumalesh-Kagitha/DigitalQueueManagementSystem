package com.digitalqueue.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.digitalqueue.entity.Role;
import com.digitalqueue.repository.RoleRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) {
        seedRole("ADMIN");
        seedRole("CONTROLLER");
        seedRole("USER");
    }

    private void seedRole(String name) {
        if (roleRepository.findByRoleName(name).isEmpty()) {
            roleRepository.save(new Role(null, name));
            log.info("Role '{}' created.", name);
        }
    }
}
