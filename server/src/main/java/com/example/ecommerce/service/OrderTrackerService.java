package com.example.ecommerce.service;

import org.springframework.stereotype.Service;

import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

@Service
public class OrderTrackerService {

    // Initial seed data to make analytics look premium and populated out of the box
    private final AtomicReference<Double> totalSales = new AtomicReference<>(12450.00);
    private final AtomicReference<Double> totalProfit = new AtomicReference<>(4320.00);
    private final AtomicInteger totalOrders = new AtomicInteger(84);

    public double getTotalSales() {
        return totalSales.get();
    }

    public double getTotalProfit() {
        return totalProfit.get();
    }

    public int getTotalOrders() {
        return totalOrders.get();
    }

    public synchronized void recordSale(double price, double cost, int quantity) {
        double saleAmount = price * quantity;
        double profitAmount = (price - cost) * quantity;
        
        totalSales.updateAndGet(current -> current + saleAmount);
        totalProfit.updateAndGet(current -> current + profitAmount);
        totalOrders.incrementAndGet();
    }
}
