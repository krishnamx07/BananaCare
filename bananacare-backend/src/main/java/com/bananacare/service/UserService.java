package com.bananacare.service;

import com.bananacare.dto.RegisterRequest;
import com.bananacare.entity.Role;
import com.bananacare.entity.User;
import com.bananacare.repository.UserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public static class DuplicateEmailException extends RuntimeException {}

    public User register(RegisterRequest request) {
        String email = request.getEmail().toLowerCase().trim();
        if (userRepository.existsByEmail(email)) {
            throw new DuplicateEmailException();
        }

        User user = User.builder()
            .name(request.getName())
            .email(email)
            .password(passwordEncoder.encode(request.getPassword()))
            .phone(request.getPhone())
            .preferredLanguage(request.getPreferredLanguage())
            .role(Role.FARMER)
            .build();

        try {
            return userRepository.save(user);
        } catch (DataIntegrityViolationException ex) {
            // A concurrent sign-up can win after the initial availability check.
            if (userRepository.existsByEmail(email)) {
                throw new DuplicateEmailException();
            }
            throw ex;
        }
    }
}
