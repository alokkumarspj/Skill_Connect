package com.skillconnect.enrollment.repository;

import com.skillconnect.enrollment.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Data access repository for student course enrollments.
 * 
 */
@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    // Retrieve all course subscriptions for a student
    List<Enrollment> findByStudentIdOrderByEnrollmentDateDesc(Long studentId);

    // Check duplicate enrollment
    boolean existsByStudentIdAndCourseId(Long studentId, Long courseId);

    // Retrieve specific enrollment record by student and course
    Optional<Enrollment> findByStudentIdAndCourseId(Long studentId, Long courseId);

    // Count enrollments by student
    long countByStudentId(Long studentId);
}
