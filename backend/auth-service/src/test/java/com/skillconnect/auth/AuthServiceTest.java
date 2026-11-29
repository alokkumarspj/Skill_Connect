package com.skillconnect.auth;

import com.skillconnect.auth.config.JwtTokenProvider;
import com.skillconnect.auth.dto.AuthResponseDto;
import com.skillconnect.auth.dto.LoginRequestDto;
import com.skillconnect.auth.entity.Role;
import com.skillconnect.auth.entity.User;
import com.skillconnect.auth.exception.InvalidCredentialsException;
import com.skillconnect.auth.repository.UserRepository;
import com.skillconnect.auth.service.impl.AuthServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Authentication service unit tests.
 * Covers successful login and rejection of invalid credentials.
 * 
 */
@ExtendWith(MockitoExtension.class)
public class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtTokenProvider tokenProvider;

    @InjectMocks
    private AuthServiceImpl authService;

    private User sampleUser;

    @BeforeEach
    void setUp() {
        sampleUser = new User();
        sampleUser.setId(10L);
        sampleUser.setName("Alok Kumar");
        sampleUser.setEmail("alok.kumar@example.com");
        sampleUser.setPassword("hashed_secret");
        sampleUser.setRole(Role.ROLE_STUDENT);
        sampleUser.setCreatedAt(LocalDateTime.now());
    }

    @Test
    @DisplayName("Test: Successful User Authentication and Token Generation")
    public void testLogin_Success() {
        LoginRequestDto request = new LoginRequestDto("alok.kumar@example.com", "Password@123");

        when(userRepository.findByEmail("alok.kumar@example.com")).thenReturn(Optional.of(sampleUser));
        when(passwordEncoder.matches("Password@123", "hashed_secret")).thenReturn(true);
        when(tokenProvider.generateToken(sampleUser)).thenReturn("sample.jwt.token");

        AuthResponseDto response = authService.login(request);

        assertNotNull(response);
        assertEquals("sample.jwt.token", response.getToken());
        assertEquals("Alok Kumar", response.getUser().getName());
        assertEquals(Role.ROLE_STUDENT, response.getUser().getRole());
    }

    @Test
    @DisplayName("Test: Login Fails with Incorrect Password")
    public void testLogin_BadPasswordFails() {
        LoginRequestDto request = new LoginRequestDto("alok.kumar@example.com", "WrongPassword");

        when(userRepository.findByEmail("alok.kumar@example.com")).thenReturn(Optional.of(sampleUser));
        when(passwordEncoder.matches("WrongPassword", "hashed_secret")).thenReturn(false);

        assertThrows(InvalidCredentialsException.class, () -> {
            authService.login(request);
        });

        verify(tokenProvider, never()).generateToken(any());
    }
}
