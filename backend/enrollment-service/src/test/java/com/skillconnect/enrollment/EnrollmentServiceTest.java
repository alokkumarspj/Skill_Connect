package com.skillconnect.enrollment;

import com.skillconnect.enrollment.client.CourseClient;
import com.skillconnect.enrollment.dto.CourseDto;
import com.skillconnect.enrollment.dto.EnrollmentRequestDto;
import com.skillconnect.enrollment.dto.EnrollmentResponseDto;
import com.skillconnect.enrollment.entity.Enrollment;
import com.skillconnect.enrollment.entity.EnrollmentStatus;
import com.skillconnect.enrollment.exception.DuplicateEnrollmentException;
import com.skillconnect.enrollment.repository.EnrollmentRepository;
import com.skillconnect.enrollment.service.impl.EnrollmentServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit tests for Enrollment Service logic.
 * Demonstrates successful enrollment and duplicate prevention.
 * 
 */
@ExtendWith(MockitoExtension.class)
public class EnrollmentServiceTest {

    @Mock
    private EnrollmentRepository enrollmentRepository;

    @Mock
    private CourseClient courseClient;

    @InjectMocks
    private EnrollmentServiceImpl enrollmentService;

    private CourseDto mockCourse;

    @BeforeEach
    void setUp() {
        mockCourse = new CourseDto(
                1L,
                "Full Stack Java",
                "Web Development",
                "Spring Boot",
                "8 Weeks",
                "Rajesh Kulkarni",
                BigDecimal.valueOf(4999.00)
        );
    }

    @Test
    @DisplayName("Test 4: Successful Student Course Enrollment")
    public void testEnrollStudent_Success() {
        EnrollmentRequestDto request = new EnrollmentRequestDto(100L, 1L);

        when(enrollmentRepository.existsByStudentIdAndCourseId(100L, 1L)).thenReturn(false);
        when(courseClient.getCourseById(1L)).thenReturn(mockCourse);

        Enrollment savedEnrollment = new Enrollment(100L, 1L, EnrollmentStatus.ENROLLED);
        savedEnrollment.setId(50L);
        savedEnrollment.setEnrollmentDate(LocalDateTime.now());

        when(enrollmentRepository.save(any(Enrollment.class))).thenReturn(savedEnrollment);

        EnrollmentResponseDto response = enrollmentService.enrollStudent(request);

        assertNotNull(response);
        assertEquals(50L, response.getId());
        assertEquals(100L, response.getStudentId());
        assertEquals(1L, response.getCourseId());
        assertEquals("Full Stack Java", response.getCourseTitle());
        assertEquals(EnrollmentStatus.ENROLLED, response.getStatus());

        verify(enrollmentRepository, times(1)).save(any(Enrollment.class));
    }

    @Test
    @DisplayName("Test 5: Rejects Duplicate Enrollment")
    public void testEnrollStudent_DuplicateFails() {
        EnrollmentRequestDto request = new EnrollmentRequestDto(100L, 1L);

        when(enrollmentRepository.existsByStudentIdAndCourseId(100L, 1L)).thenReturn(true);

        assertThrows(DuplicateEnrollmentException.class, () -> {
            enrollmentService.enrollStudent(request);
        });

        verify(enrollmentRepository, never()).save(any(Enrollment.class));
    }
}
