package com.corpbank.system.config;

import com.corpbank.system.model.Role;
import com.corpbank.system.model.User;
import com.corpbank.system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User(); // Using manual constructor or setters
            admin.setUsername("admin");
            admin.setPassword(encoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            admin.setActive(true);
            userRepository.save(admin);
            System.out.println("Admin user created: admin / admin123");
        }

        // Optional: seed RM and Analyst for testing
        if (!userRepository.existsByUsername("rm")) {
            User rm = new User();
            rm.setUsername("rm");
            rm.setPassword(encoder.encode("rm123"));
            rm.setRole(Role.RELATIONSHIP_MANAGER);
            rm.setActive(true);
            userRepository.save(rm);
        }

        if (!userRepository.existsByUsername("analyst")) {
            User analyst = new User();
            analyst.setUsername("analyst");
            analyst.setPassword(encoder.encode("analyst123"));
            analyst.setRole(Role.ANALYST);
            analyst.setActive(true);
            userRepository.save(analyst);
        }
    }
}
