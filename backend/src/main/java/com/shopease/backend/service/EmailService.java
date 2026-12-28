package com.shopease.backend.service;

import org.springframework.stereotype.Service;

@Service
public class EmailService {

    public void sendVerificationEmail(String email, String name, String token) {
        System.out.println("Email verification temporarily disabled.");
    }

    public void sendWelcomeEmail(String email, String name) {
        System.out.println("Welcome email temporarily disabled.");
    }
}

