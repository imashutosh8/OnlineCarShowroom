package com.showroom.service.impl;

import com.showroom.dto.CarDto;
import com.showroom.entity.Car;
import com.showroom.exception.ResourceNotFoundException;
import com.showroom.repository.CarRepository;
import com.showroom.service.CarService;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CarServiceImpl implements CarService {

    private final CarRepository carRepository;

    @Override
    public Page<CarDto> getAllCars(String brand, String fuelType, Double minPrice, Double maxPrice, String keyword, Pageable pageable) {
        Specification<Car> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (brand != null && !brand.isEmpty()) {
                predicates.add(cb.equal(cb.lower(root.get("brand")), brand.toLowerCase()));
            }
            if (fuelType != null && !fuelType.isEmpty()) {
                predicates.add(cb.equal(cb.lower(root.get("fuelType")), fuelType.toLowerCase()));
            }
            if (minPrice != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), minPrice));
            }
            if (maxPrice != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), maxPrice));
            }
            if (keyword != null && !keyword.isEmpty()) {
                String likeKeyword = "%" + keyword.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("brand")), likeKeyword),
                        cb.like(cb.lower(root.get("model")), likeKeyword),
                        cb.like(cb.lower(root.get("description")), likeKeyword)
                ));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return carRepository.findAll(spec, pageable).map(this::mapToDto);
    }

    @Override
    public CarDto getCarById(Long id) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Car not found with id: " + id));
        return mapToDto(car);
    }

    @Override
    public CarDto createCar(CarDto carDto) {
        Car car = mapToEntity(carDto);
        Car savedCar = carRepository.save(car);
        return mapToDto(savedCar);
    }

    @Override
    public CarDto updateCar(Long id, CarDto carDto) {
        Car existingCar = carRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Car not found with id: " + id));

        existingCar.setBrand(carDto.getBrand());
        existingCar.setModel(carDto.getModel());
        existingCar.setModelYear(carDto.getModelYear());
        existingCar.setPrice(carDto.getPrice());
        existingCar.setFuelType(carDto.getFuelType());
        existingCar.setTransmission(carDto.getTransmission());
        existingCar.setDescription(carDto.getDescription());
        
        if (carDto.getImageUrl() != null) {
            existingCar.setImageUrl(carDto.getImageUrl());
        }
        if (carDto.getQuantity() != null) {
            existingCar.setQuantity(carDto.getQuantity());
        }

        Car updatedCar = carRepository.save(existingCar);
        return mapToDto(updatedCar);
    }

    @Override
    public void deleteCar(Long id) {
        Car existingCar = carRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Car not found with id: " + id));
        carRepository.delete(existingCar);
    }

    @Override
    public CarDto updateCarImage(Long id, String imageUrl) {
        Car existingCar = carRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Car not found with id: " + id));
        existingCar.setImageUrl(imageUrl);
        return mapToDto(carRepository.save(existingCar));
    }

    private CarDto mapToDto(Car car) {
        return CarDto.builder()
                .id(car.getId())
                .brand(car.getBrand())
                .model(car.getModel())
                .modelYear(car.getModelYear())
                .price(car.getPrice())
                .fuelType(car.getFuelType())
                .transmission(car.getTransmission())
                .description(car.getDescription())
                .imageUrl(car.getImageUrl())
                .quantity(car.getQuantity())
                .inStock(car.getQuantity() != null && car.getQuantity() > 0)
                .build();
    }

    private Car mapToEntity(CarDto dto) {
        return Car.builder()
                .brand(dto.getBrand())
                .model(dto.getModel())
                .modelYear(dto.getModelYear())
                .price(dto.getPrice())
                .fuelType(dto.getFuelType())
                .transmission(dto.getTransmission())
                .description(dto.getDescription())
                .imageUrl(dto.getImageUrl())
                .quantity(dto.getQuantity() != null ? dto.getQuantity() : 1)
                .build();
    }
}
