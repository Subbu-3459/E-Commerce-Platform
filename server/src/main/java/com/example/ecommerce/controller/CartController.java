package com.example.ecommerce.controller;

import com.example.ecommerce.dto.CartItemRequest;
import com.example.ecommerce.model.CartItem;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.CartItemRepository;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    public CartController(CartItemRepository cartItemRepository, ProductRepository productRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
    }

    private Long getCurrentUserId() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof User user) {
            return user.getId();
        }
        throw new IllegalStateException("User not authenticated");
    }

    @GetMapping
    public List<CartItem> getCart() {
        return cartItemRepository.findByUserId(getCurrentUserId());
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody CartItemRequest request) {
        Long userId = getCurrentUserId();

        Optional<Product> productOpt = productRepository.findById(request.getProductId());
        if (productOpt.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Product not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        Product product = productOpt.get();
        CartItem cartItem = cartItemRepository.findByUserIdAndProductId(userId, product.getId())
                .map(existing -> {
                    existing.setQuantity(existing.getQuantity() + request.getQuantity());
                    return existing;
                })
                .orElseGet(() -> new CartItem(userId, product, request.getQuantity(), true));

        return ResponseEntity.ok(cartItemRepository.save(cartItem));
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateCartItem(@RequestBody CartItemRequest request) {
        Long userId = getCurrentUserId();

        Optional<CartItem> itemOpt = cartItemRepository.findByUserIdAndProductId(userId, request.getProductId());
        if (itemOpt.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Cart item not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        CartItem item = itemOpt.get();
        if (request.getQuantity() > 0) {
            item.setQuantity(request.getQuantity());
        }
        if (request.getSelected() != null) {
            item.setSelected(request.getSelected());
        }
        return ResponseEntity.ok(cartItemRepository.save(item));
    }

    @DeleteMapping("/remove/{productId}")
    @Transactional
    public ResponseEntity<?> removeCartItem(@PathVariable Long productId) {
        Long userId = getCurrentUserId();

        Optional<CartItem> itemOpt = cartItemRepository.findByUserIdAndProductId(userId, productId);
        if (itemOpt.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Cart item not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        cartItemRepository.delete(itemOpt.get());
        Map<String, String> response = new HashMap<>();
        response.put("message", "Item removed from cart");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/clear")
    @Transactional
    public ResponseEntity<?> clearCart() {
        cartItemRepository.deleteByUserId(getCurrentUserId());
        Map<String, String> response = new HashMap<>();
        response.put("message", "Cart cleared successfully");
        return ResponseEntity.ok(response);
    }
}
