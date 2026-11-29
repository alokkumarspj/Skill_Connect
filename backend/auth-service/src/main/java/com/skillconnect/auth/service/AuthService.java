package com.skillconnect.auth.service;

import com.skillconnect.auth.dto.AuthResponseDto;
import com.skillconnect.auth.dto.LoginRequestDto;
import com.skillconnect.auth.dto.RegisterRequestDto;
import com.skillconnect.auth.dto.UserDto;

/**
 * Service contract for authentication and user registration.
 * 
 */
public interface AuthService {

    AuthResponseDto register(RegisterRequestDto requestDto);

    AuthResponseDto login(LoginRequestDto requestDto);

    UserDto getCurrentUser(String email);

    boolean validateToken(String token);
}
