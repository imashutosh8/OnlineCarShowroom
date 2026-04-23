package com.showroom.service;

import com.showroom.dto.UserDto;

import java.util.List;

public interface UserService {
    UserDto getCurrentUser(String email);
    List<UserDto> getAllUsers();
}
