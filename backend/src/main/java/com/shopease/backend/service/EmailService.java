package com.shopease.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.base-url}")
    private String baseUrl;

    @Value("${app.mail.from}")
    private String fromEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(String email, String name, String token) {

        String verificationLink =
                baseUrl + "/api/auth/verify?token=" + token;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(email);
        message.setSubject("Verify your ShopEase account");

        message.setText(
                "Hello " + name + ",\n\n" +
                "Welcome to ShopEase!\n\n" +
                "Please click the link below to verify your email address:\n\n" +
                verificationLink + "\n\n" +
                "This link expires in 24 hours.\n\n" +
                "If you did not register with ShopEase, please ignore this email.\n\n" +
                "Regards,\nShopEase Team"
        );

        mailSender.send(message);
    }

    public void sendWelcomeEmail(String email, String name) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(email);
        message.setSubject("Welcome to ShopEase!");

        message.setText(
                "Hello " + name + ",\n\n" +
                "Your email has been successfully verified!\n\n" +
                "Your ShopEase registration is now complete.\n\n" +
                "You can now log in and start shopping.\n\n" +
                "Thank you for joining ShopEase!\n\n" +
                "Regards,\nShopEase Team"
        );

        mailSender.send(message);
    }
}
