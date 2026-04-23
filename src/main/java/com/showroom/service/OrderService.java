package com.showroom.service;

import com.showroom.dto.OrderDto;
import com.showroom.dto.OrderRequest;

import java.util.List;

public interface OrderService {
    OrderDto placeOrder(String userEmail, OrderRequest orderRequest);
    List<OrderDto> getUserOrders(String userEmail);
    List<OrderDto> getAllOrders();
    OrderDto updateOrderStatus(Long orderId, String status);
}
