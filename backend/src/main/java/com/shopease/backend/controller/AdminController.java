package com.shopease.backend.controller;

import com.shopease.backend.entity.Order;
import com.shopease.backend.entity.OrderItem;
import com.shopease.backend.entity.User;
import com.shopease.backend.repository.OrderRepository;
import com.shopease.backend.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

    public AdminController(
            UserRepository userRepository,
            OrderRepository orderRepository) {
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllCustomers() {
        List<Map<String, Object>> customers = new ArrayList<>();

        for (User user : userRepository.findAll()) {
            if (!"CUSTOMER".equals(user.getRole())) {
                continue;
            }

            Map<String, Object> data = new LinkedHashMap<>();
            data.put("id", user.getId());
            data.put("name", user.getName());
            data.put("email", user.getEmail());
            data.put("role", user.getRole());
            data.put("verified", user.isVerified());

            customers.add(data);
        }

        return ResponseEntity.ok(customers);
    }

    @GetMapping("/orders")
    @Transactional(readOnly = true)
    public ResponseEntity<?> getAllOrders() {
        List<Order> orders = orderRepository.findAll();
        List<Map<String, Object>> result = new ArrayList<>();

        for (Order order : orders) {
            Map<String, Object> data = new LinkedHashMap<>();

            data.put("orderId", order.getId());
            data.put("customerName", order.getCustomerName());
            data.put("customerEmail", order.getCustomerEmail());
            data.put("phone", order.getPhone());
            data.put("address", order.getAddress());
            data.put("city", order.getCity());
            data.put("state", order.getState());
            data.put("pincode", order.getPincode());
            data.put("paymentMethod", order.getPaymentMethod());
            data.put("status", order.getStatus());
            data.put("totalAmount", order.getTotalAmount());
            data.put("createdAt", order.getCreatedAt());

            List<Map<String, Object>> items = new ArrayList<>();

            for (OrderItem item : order.getItems()) {
                Map<String, Object> itemData = new LinkedHashMap<>();
                itemData.put("productName", item.getProduct().getName());
                itemData.put("quantity", item.getQuantity());
                itemData.put("unitPrice", item.getUnitPrice());
                items.add(itemData);
            }

            data.put("items", items);
            result.add(data);
        }

        return ResponseEntity.ok(result);
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        String status = request.get("status");

        List<String> allowedStatuses = Arrays.asList(
            "PENDING", "PROCESSING", "SHIPPED",
            "DELIVERED", "CANCELLED"
        );

        if (status == null || !allowedStatuses.contains(status.toUpperCase())) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Invalid order status")
            );
        }

        Optional<Order> optionalOrder = orderRepository.findById(id);

        if (optionalOrder.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Order order = optionalOrder.get();
        order.setStatus(status.toUpperCase());
        orderRepository.save(order);

        return ResponseEntity.ok(
            Map.of("message", "Order status updated successfully")
        );
    }
}
