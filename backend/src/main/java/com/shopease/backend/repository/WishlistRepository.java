
package com.shopease.backend.repository;

import com.shopease.backend.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WishlistRepository
        extends JpaRepository<WishlistItem, Long> {

    List<WishlistItem> findByUser_Email(String email);

    boolean existsByUser_IdAndProduct_Id(
        Long userId, Long productId
    );

    void deleteByUser_IdAndProduct_Id(
        Long userId, Long productId
    );
}
