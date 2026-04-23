package com.showroom.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CarDto {
    private Long id;

    @NotBlank(message = "Brand is required")
    private String brand;

    @NotBlank(message = "Model is required")
    private String model;

    @NotNull(message = "Model year is required")
    private Integer modelYear;

    @NotNull(message = "Price is required")
    private Double price;

    @NotBlank(message = "Fuel type is required")
    private String fuelType;

    private String transmission;
    private String description;
    private String imageUrl;
    private Integer quantity;
    private Boolean inStock;
}
