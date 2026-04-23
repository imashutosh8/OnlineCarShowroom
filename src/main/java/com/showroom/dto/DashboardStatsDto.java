package com.showroom.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDto {
    private long totalCarsInStock;
    private long totalCarsSold;
    private double totalRevenue;
    private long pendingOrders;
    private long approvedOrders;
    private long rejectedOrders;
    private double monthlyRevenue;
    private long monthlySales;
    private double yearlyRevenue;
    private long yearlySales;
    private List<MonthlySalesData> monthlySalesChart;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MonthlySalesData {
        private String month;
        private long count;
        private double revenue;
    }
}
