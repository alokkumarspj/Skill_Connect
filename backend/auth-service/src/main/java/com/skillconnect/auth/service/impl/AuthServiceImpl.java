package com.skillconnect.auth.service.impl;

import com.skillconnect.auth.config.JwtTokenProvider;
import com.skillconnect.auth.dto.AuthResponseDto;
import com.skillconnect.auth.dto.LoginRequestDto;
import com.skillconnect.auth.dto.RegisterRequestDto;
import com.skillconnect.auth.dto.UserDto;
import com.skillconnect.auth.entity.Role;
import com.skillconnect.auth.entity.User;
import com.skillconnect.auth.exception.InvalidCredentialsException;
import com.skillconnect.auth.exception.UserAlreadyExistsException;
import com.skillconnect.auth.repository.UserRepository;
import com.skillconnect.auth.service.AuthService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service implementation for user registration, authentication, and JWT issuance.
 * 
 */
@Service
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    @Override
    public AuthResponseDto register(RegisterRequestDto requestDto) {
        // 1. Guard against email duplication
        if (userRepository.existsByEmail(requestDto.getEmail().trim().toLowerCase())) {
            throw new UserAlreadyExistsException("An account with email " + requestDto.getEmail() + " already exists.");
        }

        // 2. Hash password with BCrypt
        String encodedPassword = passwordEncoder.encode(requestDto.getPassword());

        // 3. Persist user entity
        Role userRole = requestDto.getRole() != null ? requestDto.getRole() : Role.ROLE_STUDENT;
        User user = new User(
                requestDto.getName().trim(),
                requestDto.getEmail().trim().toLowerCase(),
                encodedPassword,
                userRole
        );
        User savedUser = userRepository.save(user);

        // 4. Generate JWT token
        String token = tokenProvider.generateToken(savedUser);
        UserDto userDto = mapToUserDto(savedUser);

        return new AuthResponseDto(token, userDto);
    }

    @Override
    @Transactional(readOnly = true)
    public AuthResponseDto login(LoginRequestDto requestDto) {
        String email = requestDto.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password credentials provided."));

        // Verify password against BCrypt hash
        if (!passwordEncoder.matches(requestDto.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password credentials provided.");
        }

        // Generate JWT token
        String token = tokenProvider.generateToken(user);
        UserDto userDto = mapToUserDto(user);

        return new AuthResponseDto(token, userDto);
    }

    @Override
    @Transactional(readOnly = true)
    public UserDto getCurrentUser(String email) {
        User user = userRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new InvalidCredentialsException("User session not found for: " + email));
        return mapToUserDto(user);
    }

    @Override
    public boolean validateToken(String token) {
        return tokenProvider.validateToken(token);
    }

    private UserDto mapToUserDto(User user) {
        return new UserDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getCreatedAt()
        );
    }
}
