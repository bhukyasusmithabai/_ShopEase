
package com.shopease.backend.controller;

import com.shopease.backend.entity.Product;
import com.shopease.backend.service.WishlistService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin(origins = "http://localhost:5173")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @GetMapping
    public List<Product> getWishlist(Authentication authentication) {
        return wishlistService.getWishlist(authentication.getName());
    }

    @PostMapping("/{productId}")
    public ResponseEntity<?> addToWishlist(
            @PathVariable Long productId,
            Authentication authentication) {

        wishlistService.addToWishlist(
            authentication.getName(), productId
        );

        return ResponseEntity.ok(
            Map.of("message", "Product added to wishlist")
        );
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<?> removeFromWishlist(
            @PathVariable Long productId,
            Authentication authentication) {

        wishlistService.removeFromWishlist(
            authentication.getName(), productId
        );

        return ResponseEntity.ok(
            Map.of("message", "Product removed from wishlist")
        );
    }
}
