package com.shopease.backend.repository;

import com.shopease.backend.entity.Order;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    @EntityGraph(attributePaths = {"items", "items.product"})
    List<Order> findByUser_EmailOrderByCreatedAtDesc(String email);

    @Override
    @EntityGraph(attributePaths = {"items", "items.product"})
    List<Order> findAll();
}
