package com.showroom.service.impl;

import com.showroom.dto.OrderDto;
import com.showroom.dto.OrderItemDto;
import com.showroom.dto.OrderRequest;
import com.showroom.entity.Car;
import com.showroom.entity.Order;
import com.showroom.entity.OrderItem;
import com.showroom.entity.User;
import com.showroom.exception.ResourceNotFoundException;
import com.showroom.repository.CarRepository;
import com.showroom.repository.OrderRepository;
import com.showroom.repository.UserRepository;
import com.showroom.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CarRepository carRepository;

    @Override
    @Transactional
    public OrderDto placeOrder(String userEmail, OrderRequest orderRequest) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Order order = Order.builder()
                .user(user)
                .orderDate(LocalDateTime.now())
                .status("PENDING") // Orders start as PENDING until approved by admin
                .build();

        double totalAmount = 0.0;

        for (Long carId : orderRequest.getCarIds()) {
            Car car = carRepository.findById(carId)
                    .orElseThrow(() -> new ResourceNotFoundException("Car not found with id: " + carId));

            if (car.getQuantity() == null || car.getQuantity() <= 0) {
                throw new RuntimeException("Car " + car.getBrand() + " " + car.getModel() + " is out of stock");
            }

            // Decrement stock
            car.setQuantity(car.getQuantity() - 1);
            carRepository.save(car);

            OrderItem orderItem = OrderItem.builder()
                    .car(car)
                    .priceAtPurchase(car.getPrice())
                    .build();

            order.addOrderItem(orderItem);
            totalAmount += car.getPrice();
        }

        order.setTotalAmount(totalAmount);
        Order savedOrder = orderRepository.save(order);

        return mapToDto(savedOrder);
    }

    @Override
    public List<OrderDto> getUserOrders(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return orderRepository.findByUserId(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<OrderDto> getAllOrders() {
        return orderRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public OrderDto updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));
        order.setStatus(status);
        Order updatedOrder = orderRepository.save(order);
        return mapToDto(updatedOrder);
    }

    private OrderDto mapToDto(Order order) {
        List<OrderItemDto> items = order.getOrderItems().stream().map(item ->
                OrderItemDto.builder()
                        .id(item.getId())
                        .carId(item.getCar().getId())
                        .carBrand(item.getCar().getBrand())
                        .carModel(item.getCar().getModel())
                        .priceAtPurchase(item.getPriceAtPurchase())
                        .build()
        ).collect(Collectors.toList());

        return OrderDto.builder()
                .id(order.getId())
                .userId(order.getUser().getId())
                .customerName(order.getUser().getFirstName() + " " + order.getUser().getLastName())
                .customerEmail(order.getUser().getEmail())
                .orderDate(order.getOrderDate())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus())
                .items(items)
                .build();
    }
}
