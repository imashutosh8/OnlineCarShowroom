package com.showroom.service.impl;

import com.showroom.dto.CarDto;
import com.showroom.dto.WishlistDto;
import com.showroom.entity.Car;
import com.showroom.entity.User;
import com.showroom.entity.Wishlist;
import com.showroom.exception.BadRequestException;
import com.showroom.exception.ResourceNotFoundException;
import com.showroom.repository.CarRepository;
import com.showroom.repository.UserRepository;
import com.showroom.repository.WishlistRepository;
import com.showroom.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishlistServiceImpl implements WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final CarRepository carRepository;

    @Override
    public WishlistDto addToWishlist(String userEmail, Long carId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (wishlistRepository.existsByUserIdAndCarId(user.getId(), carId)) {
            throw new BadRequestException("Car already in wishlist");
        }

        Car car = carRepository.findById(carId)
                .orElseThrow(() -> new ResourceNotFoundException("Car not found"));

        Wishlist wishlist = Wishlist.builder()
                .user(user)
                .car(car)
                .build();

        Wishlist savedWishlist = wishlistRepository.save(wishlist);
        return mapToDto(savedWishlist);
    }

    @Override
    public void removeFromWishlist(String userEmail, Long carId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Wishlist wishlist = wishlistRepository.findByUserIdAndCarId(user.getId(), carId)
                .orElseThrow(() -> new ResourceNotFoundException("Wishlist item not found"));

        wishlistRepository.delete(wishlist);
    }

    @Override
    public List<WishlistDto> getUserWishlist(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return wishlistRepository.findByUserId(user.getId()).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private WishlistDto mapToDto(Wishlist wishlist) {
        Car car = wishlist.getCar();
        CarDto carDto = CarDto.builder()
                .id(car.getId())
                .brand(car.getBrand())
                .model(car.getModel())
                .modelYear(car.getModelYear())
                .price(car.getPrice())
                .fuelType(car.getFuelType())
                .transmission(car.getTransmission())
                .description(car.getDescription())
                .imageUrl(car.getImageUrl())
                .build();

        return WishlistDto.builder()
                .id(wishlist.getId())
                .carId(car.getId())
                .car(carDto)
                .build();
    }
}
