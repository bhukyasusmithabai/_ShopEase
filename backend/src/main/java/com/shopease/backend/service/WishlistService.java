
package com.shopease.backend.service;

import com.shopease.backend.entity.*;
import com.shopease.backend.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public WishlistService(
            WishlistRepository wishlistRepository,
            UserRepository userRepository,
            ProductRepository productRepository) {
        this.wishlistRepository = wishlistRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    public List<Product> getWishlist(String email) {
        return wishlistRepository.findByUser_Email(email)
                .stream()
                .map(WishlistItem::getProduct)
                .toList();
    }

    public void addToWishlist(String email, Long productId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new IllegalArgumentException("User not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                    new IllegalArgumentException("Product not found"));

        boolean alreadyExists =
            wishlistRepository.existsByUser_IdAndProduct_Id(
                user.getId(), productId
            );

        if (!alreadyExists) {
            wishlistRepository.save(
                new WishlistItem(user, product)
            );
        }
    }

    @Transactional
    public void removeFromWishlist(String email, Long productId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new IllegalArgumentException("User not found"));

        wishlistRepository.deleteByUser_IdAndProduct_Id(
            user.getId(), productId
        );
    }
}
