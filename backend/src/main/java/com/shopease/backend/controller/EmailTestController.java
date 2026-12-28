
package com.shopease.backend.controller;

import com.shopease.backend.service.EmailService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class EmailTestController {

    private final EmailService emailService;

    public EmailTestController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/send-email")
    public Map<String, String> sendTestEmail(
            @RequestParam String email) {

        emailService.sendVerificationEmail(
                email,
                "ShopEase Test",
                "test-token-123"
        );

        return Map.of("message", "Test email sent");
    }
}
