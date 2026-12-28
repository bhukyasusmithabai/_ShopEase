
package com.shopease.backend.controller;

import com.shopease.backend.entity.Order;
import com.shopease.backend.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<?> placeOrder(
            @RequestBody OrderService.OrderRequest request,
            Authentication authentication) {
        try {
            Order order = orderService.createOrder(
                authentication.getName(), request
            );

            return ResponseEntity.ok(Map.of(
                "message", "Order placed successfully",
                "orderId", order.getId(),
                "totalAmount", order.getTotalAmount(),
                "status", order.getStatus()
            ));
        } catch (IllegalArgumentException exception) {
            return ResponseEntity.badRequest().body(
                Map.of("message", exception.getMessage())
            );
        }
    }

    @GetMapping
    public ResponseEntity<?> getMyOrders(Authentication authentication) {
        return ResponseEntity.ok(
            orderService.getMyOrders(authentication.getName())
        );
    }
}
