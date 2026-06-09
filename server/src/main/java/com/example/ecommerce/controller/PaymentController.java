package com.example.ecommerce.controller;

import com.example.ecommerce.model.CartItem;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.model.User;
import com.example.ecommerce.repository.CartItemRepository;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.service.OrderTrackerService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final OrderTrackerService orderTrackerService;

    public PaymentController(CartItemRepository cartItemRepository, ProductRepository productRepository, OrderTrackerService orderTrackerService) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.orderTrackerService = orderTrackerService;
    }

    private Long getCurrentUserId() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof User) {
            return ((User) principal).getId();
        }
        throw new IllegalStateException("User not authenticated");
    }

    @PostMapping("/checkout")
    @Transactional
    public ResponseEntity<?> checkout() {
        Long userId = getCurrentUserId();
        List<CartItem> cartItems = cartItemRepository.findByUserId(userId);
        
        List<CartItem> selectedItems = cartItems.stream()
                .filter(CartItem::isSelected)
                .collect(Collectors.toList());
        
        if (selectedItems.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "No items selected in the cart for checkout");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        // Validate stock and process purchase
        for (CartItem item : selectedItems) {
            Product product = item.getProduct();
            if (product.getStockQuantity() < item.getQuantity()) {
                Map<String, String> response = new HashMap<>();
                response.put("message", "Insufficient stock for product: " + product.getName());
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }
        }

        // Complete checkout logic: update stock and record sales
        for (CartItem item : selectedItems) {
            Product product = item.getProduct();
            product.setStockQuantity(product.getStockQuantity() - item.getQuantity());
            productRepository.save(product);
            
            // Record sale for admin analytics
            orderTrackerService.recordSale(product.getPrice(), product.getCostPrice(), item.getQuantity());
        }

        // Clear only selected items from user's cart
        cartItemRepository.deleteByUserIdAndSelected(userId, true);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Mock payment processed successfully! Your order has been placed.");
        response.put("orderId", "ORD-" + System.currentTimeMillis() % 1000000);
        return ResponseEntity.ok(response);
    }
}
