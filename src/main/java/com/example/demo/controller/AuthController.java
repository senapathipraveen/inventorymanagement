package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")

public class AuthController {

    @Autowired
    private UserRepository userRepository;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @PostMapping("/register")
    public String register(@RequestBody User user) {

        if (userRepository.findByEmail(user.getEmail()) != null) {
            return "User already exists!";
        }

        User newUser = new User(
                user.getEmail(),
                passwordEncoder.encode(user.getPassword())  // hashing
        );

        userRepository.save(newUser);

        return "Registered Successfully!";
    }

    @PostMapping("/login")
    public String login(@RequestBody User loginReq) {

        User existingUser = userRepository.findByEmail(loginReq.getEmail());

        if (existingUser == null) return "User not found!";

        if (!passwordEncoder.matches(loginReq.getPassword(), existingUser.getPassword())) {
            return "Invalid password!";
        }

        return "Login Successful!";
    }
}
