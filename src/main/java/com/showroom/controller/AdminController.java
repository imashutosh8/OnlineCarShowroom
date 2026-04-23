package com.showroom.controller;

import com.showroom.dto.ApiResponse;
import com.showroom.dto.DashboardStatsDto;
import com.showroom.entity.Car;
import com.showroom.entity.Order;
import com.showroom.entity.OrderItem;
import com.showroom.repository.CarRepository;
import com.showroom.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.Month;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final CarRepository carRepository;
    private final OrderRepository orderRepository;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<DashboardStatsDto>> getDashboardStats() {
        List<Car> allCars = carRepository.findAll();
        List<Order> allOrders = orderRepository.findAll();

        // Total stock: sum of all car quantities
        long totalCarsInStock = allCars.stream()
                .mapToInt(c -> c.getQuantity() != null ? c.getQuantity() : 0)
                .sum();

        // Total cars sold: count of order items in APPROVED orders
        long totalCarsSold = allOrders.stream()
                .filter(o -> "APPROVED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus()))
                .flatMap(o -> o.getOrderItems().stream())
                .count();

        // Total revenue from approved/completed orders
        double totalRevenue = allOrders.stream()
                .filter(o -> "APPROVED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus()))
                .mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount() : 0)
                .sum();

        // Order counts by status
        long pendingOrders = allOrders.stream().filter(o -> "PENDING".equals(o.getStatus())).count();
        long approvedOrders = allOrders.stream().filter(o -> "APPROVED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus())).count();
        long rejectedOrders = allOrders.stream().filter(o -> "REJECTED".equals(o.getStatus())).count();

        // Current month stats
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime startOfMonth = now.withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        
        List<Order> monthlyOrders = allOrders.stream()
                .filter(o -> o.getOrderDate() != null && o.getOrderDate().isAfter(startOfMonth))
                .filter(o -> "APPROVED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus()))
                .collect(Collectors.toList());

        double monthlyRevenue = monthlyOrders.stream()
                .mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount() : 0)
                .sum();
        long monthlySales = monthlyOrders.stream()
                .flatMap(o -> o.getOrderItems().stream())
                .count();

        // Current year stats
        LocalDateTime startOfYear = now.withMonth(1).withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        
        List<Order> yearlyOrders = allOrders.stream()
                .filter(o -> o.getOrderDate() != null && o.getOrderDate().isAfter(startOfYear))
                .filter(o -> "APPROVED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus()))
                .collect(Collectors.toList());

        double yearlyRevenue = yearlyOrders.stream()
                .mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount() : 0)
                .sum();
        long yearlySales = yearlyOrders.stream()
                .flatMap(o -> o.getOrderItems().stream())
                .count();

        // Monthly sales breakdown for chart (last 12 months)
        List<DashboardStatsDto.MonthlySalesData> monthlySalesChart = new ArrayList<>();
        for (int i = 11; i >= 0; i--) {
            LocalDateTime monthStart = now.minusMonths(i).withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
            LocalDateTime monthEnd = monthStart.plusMonths(1);
            
            String monthLabel = monthStart.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH) + " " + monthStart.getYear();
            
            List<Order> monthOrders = allOrders.stream()
                    .filter(o -> o.getOrderDate() != null 
                            && !o.getOrderDate().isBefore(monthStart) 
                            && o.getOrderDate().isBefore(monthEnd))
                    .filter(o -> "APPROVED".equals(o.getStatus()) || "COMPLETED".equals(o.getStatus()))
                    .collect(Collectors.toList());
            
            double rev = monthOrders.stream()
                    .mapToDouble(o -> o.getTotalAmount() != null ? o.getTotalAmount() : 0)
                    .sum();
            long cnt = monthOrders.stream()
                    .flatMap(o -> o.getOrderItems().stream())
                    .count();
            
            monthlySalesChart.add(DashboardStatsDto.MonthlySalesData.builder()
                    .month(monthLabel)
                    .count(cnt)
                    .revenue(rev)
                    .build());
        }

        DashboardStatsDto stats = DashboardStatsDto.builder()
                .totalCarsInStock(totalCarsInStock)
                .totalCarsSold(totalCarsSold)
                .totalRevenue(totalRevenue)
                .pendingOrders(pendingOrders)
                .approvedOrders(approvedOrders)
                .rejectedOrders(rejectedOrders)
                .monthlyRevenue(monthlyRevenue)
                .monthlySales(monthlySales)
                .yearlyRevenue(yearlyRevenue)
                .yearlySales(yearlySales)
                .monthlySalesChart(monthlySalesChart)
                .build();

        return ResponseEntity.ok(ApiResponse.success("Dashboard stats retrieved successfully", stats));
    }
}
