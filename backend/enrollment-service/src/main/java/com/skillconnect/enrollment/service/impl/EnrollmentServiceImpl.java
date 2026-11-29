package com.skillconnect.enrollment.service.impl;

import com.skillconnect.enrollment.client.CourseClient;
import com.skillconnect.enrollment.dto.CourseDto;
import com.skillconnect.enrollment.dto.EnrollmentRequestDto;
import com.skillconnect.enrollment.dto.EnrollmentResponseDto;
import com.skillconnect.enrollment.entity.Enrollment;
import com.skillconnect.enrollment.entity.EnrollmentStatus;
import com.skillconnect.enrollment.exception.DuplicateEnrollmentException;
import com.skillconnect.enrollment.exception.EnrollmentNotFoundException;
import com.skillconnect.enrollment.repository.EnrollmentRepository;
import com.skillconnect.enrollment.service.EnrollmentService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Business service managing student enrollments, duplicate verification,
 * and inter-service Course enrichment via OpenFeign.
 * 
 */
@Service
@Transactional
public class EnrollmentServiceImpl implements EnrollmentService {

    private static final Logger log = LoggerFactory.getLogger(EnrollmentServiceImpl.class);

    private final EnrollmentRepository enrollmentRepository;
    private final CourseClient courseClient;

    public EnrollmentServiceImpl(EnrollmentRepository enrollmentRepository, CourseClient courseClient) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseClient = courseClient;
    }

    @Override
    public EnrollmentResponseDto enrollStudent(EnrollmentRequestDto requestDto) {
        Long studentId = requestDto.getStudentId();
        Long courseId = requestDto.getCourseId();

        // 1. Guard against duplicate registration
        if (enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new DuplicateEnrollmentException("Student (ID: " + studentId + ") is already registered for course ID: " + courseId);
        }

        // 2. Inter-service validation via OpenFeign to Course Service
        CourseDto course = null;
        try {
            course = courseClient.getCourseById(courseId);
        } catch (Exception ex) {
            log.warn("Direct course lookup via Feign had an issue; checking exists fallback: {}", ex.getMessage());
            boolean exists = false;
            try {
                exists = courseClient.checkCourseExists(courseId);
            } catch (Exception ignored) {
            }
            if (!exists) {
                throw new RuntimeException("Target course (ID: " + courseId + ") could not be verified in Course Service.");
            }
        }

        // 3. Persist new enrollment
        Enrollment enrollment = new Enrollment();
        enrollment.setStudentId(studentId);
        enrollment.setCourseId(courseId);
        enrollment.setStatus(EnrollmentStatus.ENROLLED);
        enrollment.setEnrollmentDate(LocalDateTime.now());

        Enrollment saved = enrollmentRepository.save(enrollment);
        return mapToDto(saved, course);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EnrollmentResponseDto> getEnrollmentsByStudent(Long studentId) {
        List<Enrollment> enrollments = enrollmentRepository.findByStudentIdOrderByEnrollmentDateDesc(studentId);
        List<EnrollmentResponseDto> results = new ArrayList<>();

        for (Enrollment enrollment : enrollments) {
            CourseDto course = null;
            try {
                course = courseClient.getCourseById(enrollment.getCourseId());
            } catch (Exception ex) {
                log.warn("Could not retrieve course info for course ID: {}", enrollment.getCourseId());
            }
            results.add(mapToDto(enrollment, course));
        }

        return results;
    }

    @Override
    @Transactional(readOnly = true)
    public boolean isStudentEnrolled(Long studentId, Long courseId) {
        return enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId);
    }

    @Override
    public EnrollmentResponseDto updateStatus(Long enrollmentId, EnrollmentStatus status) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new EnrollmentNotFoundException(enrollmentId));
        enrollment.setStatus(status);
        Enrollment updated = enrollmentRepository.save(enrollment);

        CourseDto course = null;
        try {
            course = courseClient.getCourseById(updated.getCourseId());
        } catch (Exception ignored) {
        }

        return mapToDto(updated, course);
    }

    @Override
    public void cancelEnrollment(Long enrollmentId) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new EnrollmentNotFoundException(enrollmentId));
        enrollment.setStatus(EnrollmentStatus.CANCELLED);
        enrollmentRepository.save(enrollment);
    }

    private EnrollmentResponseDto mapToDto(Enrollment e, CourseDto course) {
        String title = course != null ? course.getTitle() : "Course #" + e.getCourseId();
        String category = course != null ? course.getCategory() : "General";
        String trainer = course != null ? course.getTrainer() : "Instructor";
        String duration = course != null ? course.getDuration() : "Self-paced";

        return new EnrollmentResponseDto(
                e.getId(),
                e.getStudentId(),
                e.getCourseId(),
                e.getEnrollmentDate(),
                e.getStatus(),
                title,
                category,
                trainer,
                duration
        );
    }
}
