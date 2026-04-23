package com.showroom.service;

import com.showroom.dto.CarDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CarService {
    Page<CarDto> getAllCars(String brand, String fuelType, Double minPrice, Double maxPrice, String keyword, Pageable pageable);
    CarDto getCarById(Long id);
    CarDto createCar(CarDto carDto);
    CarDto updateCar(Long id, CarDto carDto);
    void deleteCar(Long id);
    CarDto updateCarImage(Long id, String imageUrl);
}
