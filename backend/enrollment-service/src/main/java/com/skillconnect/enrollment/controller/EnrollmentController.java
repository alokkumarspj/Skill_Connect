package com.skillconnect.enrollment.controller;

import com.skillconnect.enrollment.dto.ApiResponse;
import com.skillconnect.enrollment.dto.EnrollmentRequestDto;
import com.skillconnect.enrollment.dto.EnrollmentResponseDto;
import com.skillconnect.enrollment.entity.EnrollmentStatus;
import com.skillconnect.enrollment.service.EnrollmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST controller managing student course registrations and queries.
 * 
 * Endpoints:
 * - POST  /api/enrollments
 * - GET   /api/enrollments/student/{studentId}
 * - GET   /api/enrollments/check?studentId=...&courseId=...
 * - PATCH /api/enrollments/{id}/status?status=...
 * - DELETE /api/enrollments/{id}
 * 
 */
@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    /**
     * Enroll a student into a course.
     */
    @PostMapping
    public ResponseEntity<ApiResponse<EnrollmentResponseDto>> enroll(
            @Valid @RequestBody EnrollmentRequestDto requestDto) {
        EnrollmentResponseDto response = enrollmentService.enrollStudent(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Course enrollment successful", response));
    }

    /**
     * Retrieve all enrollments for a specific student ("My Enrollments").
     */
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<EnrollmentResponseDto>> getStudentEnrollments(
            @PathVariable Long studentId) {
        List<EnrollmentResponseDto> enrollments = enrollmentService.getEnrollmentsByStudent(studentId);
        return ResponseEntity.ok(enrollments);
    }

    /**
     * Check if a student is already registered for a course.
     */
    @GetMapping("/check")
    public ResponseEntity<Map<String, Object>> checkEnrollment(
            @RequestParam Long studentId,
            @RequestParam Long courseId) {
        boolean enrolled = enrollmentService.isStudentEnrolled(studentId, courseId);
        Map<String, Object> result = new HashMap<>();
        result.put("studentId", studentId);
        result.put("courseId", courseId);
        result.put("isEnrolled", enrolled);
        return ResponseEntity.ok(result);
    }

    /**
     * Update enrollment status (e.g., mark as COMPLETED).
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<EnrollmentResponseDto>> updateStatus(
            @PathVariable Long id,
            @RequestParam EnrollmentStatus status) {
        EnrollmentResponseDto response = enrollmentService.updateStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success("Enrollment status updated", response));
    }

    /**
     * Cancel an enrollment.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> cancelEnrollment(@PathVariable Long id) {
        enrollmentService.cancelEnrollment(id);
        return ResponseEntity.ok(ApiResponse.success("Enrollment cancelled successfully"));
    }
}
