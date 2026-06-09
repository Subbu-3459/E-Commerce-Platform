package com.example.ecommerce.controller;

import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.service.OrderTrackerService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final OrderTrackerService orderTrackerService;
    private final ProductRepository productRepository;

    public AdminController(OrderTrackerService orderTrackerService, ProductRepository productRepository) {
        this.orderTrackerService = orderTrackerService;
        this.productRepository = productRepository;
    }

    @GetMapping("/analytics")
    public ResponseEntity<?> getAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        analytics.put("totalSales", orderTrackerService.getTotalSales());
        analytics.put("totalProfit", orderTrackerService.getTotalProfit());
        analytics.put("totalOrders", orderTrackerService.getTotalOrders());
        analytics.put("totalProducts", productRepository.count());
        
        return ResponseEntity.ok(analytics);
    }
}
