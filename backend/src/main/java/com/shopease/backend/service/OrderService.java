
package com.shopease.backend.service;

import com.shopease.backend.entity.*;
import com.shopease.backend.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public OrderService(OrderRepository orderRepository,
                        UserRepository userRepository,
                        ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    public record OrderItemRequest(Long productId, Integer quantity) {}

    public record OrderRequest(
        String customerName,
        String customerEmail,
        String phone,
        String address,
        String city,
        String state,
        String pincode,
        String paymentMethod,
        List<OrderItemRequest> items
    ) {}

    @Transactional
    public Order createOrder(String email, OrderRequest request) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (request.items() == null || request.items().isEmpty()) {
            throw new IllegalArgumentException("Order must contain products");
        }

        Order order = new Order();
        order.setUser(user);
        order.setCustomerName(request.customerName());
        order.setCustomerEmail(request.customerEmail());
        order.setPhone(request.phone());
        order.setAddress(request.address());
        order.setCity(request.city());
        order.setState(request.state());
        order.setPincode(request.pincode());
        order.setPaymentMethod(request.paymentMethod());
        order.setStatus("PENDING");

        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest item : request.items()) {
            if (item.productId() == null || item.quantity() == null || item.quantity() <= 0) {
                throw new IllegalArgumentException("Invalid order item");
            }

            Product product = productRepository.findById(item.productId())
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));

            total = total.add(product.getPrice().multiply(
                BigDecimal.valueOf(item.quantity())
            ));

            order.addItem(new OrderItem(product, item.quantity(), product.getPrice()));
        }

        order.setTotalAmount(total);
        return orderRepository.save(order);
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> getMyOrders(String email) {
        List<Order> orders =
            orderRepository.findByUser_EmailOrderByCreatedAtDesc(email);

        List<Map<String, Object>> result = new ArrayList<>();

        for (Order order : orders) {
            Map<String, Object> orderData = new LinkedHashMap<>();
            orderData.put("orderId", order.getId());
            orderData.put("createdAt", order.getCreatedAt());
            orderData.put("status", order.getStatus());
            orderData.put("totalAmount", order.getTotalAmount());
            orderData.put("paymentMethod", order.getPaymentMethod());

            List<Map<String, Object>> items = new ArrayList<>();

            for (OrderItem item : order.getItems()) {
                Map<String, Object> itemData = new LinkedHashMap<>();
                itemData.put("productName", item.getProduct().getName());
                itemData.put("quantity", item.getQuantity());
                itemData.put("unitPrice", item.getUnitPrice());
                items.add(itemData);
            }

            orderData.put("items", items);
            result.add(orderData);
        }

        return result;
    }
}
