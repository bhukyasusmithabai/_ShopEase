
package com.shopease.backend.service;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

import com.shopease.backend.entity.Product;
import com.shopease.backend.repository.ProductRepository;
import com.shopease.backend.repository.OrderItemRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final OrderItemRepository orderItemRepository;

    public ProductService(
            ProductRepository productRepository,
            OrderItemRepository orderItemRepository) {
        this.productRepository = productRepository;
        this.orderItemRepository = orderItemRepository;
    }

    // Customer catalogue
    public List<Product> getAllProducts() {
        return productRepository.findByActiveTrue();
    }

    // Admin catalogue
    public List<Product> getAllProductsIncludingInactive() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findByIdAndActiveTrue(id);
    }

    public Optional<Product> getProductByIdForAdmin(Long id) {
        return productRepository.findById(id);
    }

    public Product addProduct(Product product) {
        product.setActive(true);
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product updatedProduct) {
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        existingProduct.setName(updatedProduct.getName());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setImageUrl(updatedProduct.getImageUrl());
        existingProduct.setCategory(updatedProduct.getCategory());
        existingProduct.setStockQuantity(updatedProduct.getStockQuantity());

        return productRepository.save(existingProduct);
    }

    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        if (orderItemRepository.existsByProduct_Id(id)) {
            product.setActive(false);
            productRepository.save(product);
        } else {
            productRepository.delete(product);
        }
    }
}
