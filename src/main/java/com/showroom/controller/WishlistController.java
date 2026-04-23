package com.showroom.controller;

import com.showroom.dto.ApiResponse;
import com.showroom.dto.WishlistDto;
import com.showroom.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @PostMapping("/{carId}")
    public ResponseEntity<ApiResponse<WishlistDto>> addToWishlist(
            @PathVariable Long carId,
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        WishlistDto wishlist = wishlistService.addToWishlist(userEmail, carId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Car added to wishlist", wishlist));
    }

    @DeleteMapping("/{carId}")
    public ResponseEntity<ApiResponse<Void>> removeFromWishlist(
            @PathVariable Long carId,
            Authentication authentication
    ) {
        String userEmail = authentication.getName();
        wishlistService.removeFromWishlist(userEmail, carId);
        return ResponseEntity.ok(ApiResponse.success("Car removed from wishlist", null));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<WishlistDto>>> getUserWishlist(Authentication authentication) {
        String userEmail = authentication.getName();
        List<WishlistDto> wishlist = wishlistService.getUserWishlist(userEmail);
        return ResponseEntity.ok(ApiResponse.success("Wishlist retrieved successfully", wishlist));
    }
}
