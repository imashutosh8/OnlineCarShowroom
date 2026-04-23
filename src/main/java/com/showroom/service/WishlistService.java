package com.showroom.service;

import com.showroom.dto.WishlistDto;

import java.util.List;

public interface WishlistService {
    WishlistDto addToWishlist(String userEmail, Long carId);
    void removeFromWishlist(String userEmail, Long carId);
    List<WishlistDto> getUserWishlist(String userEmail);
}
