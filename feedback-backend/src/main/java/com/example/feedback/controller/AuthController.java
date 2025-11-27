package com.example.feedback.controller;

import com.example.feedback.model.User;
import com.example.feedback.repository.UserRepository;
import com.example.feedback.security.JwtService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

record RegisterRequest(@NotBlank String name, @Email @NotBlank String email, @NotBlank String password) {}
record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest req) {
        if (userRepository.existsByEmailIgnoreCase(req.email())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email already registered"));
        }
        User u = new User();
        u.setName(req.name());
        u.setEmail(req.email());
        u.setPasswordHash(passwordEncoder.encode(req.password()));
        userRepository.save(u);
        String token = jwtService.generateToken(u.getEmail(), Map.of("name", u.getName()));
        return ResponseEntity.ok(Map.of("token", token, "name", u.getName(), "email", u.getEmail()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest req) {
        var userOpt = userRepository.findByEmailIgnoreCase(req.email());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
        }
        var u = userOpt.get();
        if (!passwordEncoder.matches(req.password(), u.getPasswordHash())) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
        }
        String token = jwtService.generateToken(u.getEmail(), Map.of("name", u.getName()));
        return ResponseEntity.ok(Map.of("token", token, "name", u.getName(), "email", u.getEmail()));
    }
}


