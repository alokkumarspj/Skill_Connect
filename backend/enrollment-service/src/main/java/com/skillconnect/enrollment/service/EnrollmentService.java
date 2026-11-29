package com.skillconnect.enrollment.service;

import com.skillconnect.enrollment.dto.EnrollmentRequestDto;
import com.skillconnect.enrollment.dto.EnrollmentResponseDto;
import com.skillconnect.enrollment.entity.EnrollmentStatus;

import java.util.List;

/**
 * Service contract for student enrollment actions.
 * 
 */
public interface EnrollmentService {

    EnrollmentResponseDto enrollStudent(EnrollmentRequestDto requestDto);

    List<EnrollmentResponseDto> getEnrollmentsByStudent(Long studentId);

    boolean isStudentEnrolled(Long studentId, Long courseId);

    EnrollmentResponseDto updateStatus(Long enrollmentId, EnrollmentStatus status);

    void cancelEnrollment(Long enrollmentId);
}
