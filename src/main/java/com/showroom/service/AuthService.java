package com.showroom.service;

import com.showroom.dto.AuthRequest;
import com.showroom.dto.AuthResponse;
import com.showroom.dto.RegisterRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(AuthRequest request);
}
