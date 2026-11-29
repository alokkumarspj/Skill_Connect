package com.skillconnect.enrollment.dto;

import com.skillconnect.enrollment.entity.EnrollmentStatus;

import java.time.LocalDateTime;

/**
 * Enriched enrollment response containing subscription status and
 * course details obtained from course-service.
 * 
 */
public class EnrollmentResponseDto {

    private Long id;
    private Long studentId;
    private Long courseId;
    private LocalDateTime enrollmentDate;
    private EnrollmentStatus status;

    // Enriched fields from Course Service
    private String courseTitle;
    private String category;
    private String trainer;
    private String duration;

    public EnrollmentResponseDto() {
    }

    public EnrollmentResponseDto(Long id, Long studentId, Long courseId,
                                 LocalDateTime enrollmentDate, EnrollmentStatus status,
                                 String courseTitle, String category,
                                 String trainer, String duration) {
        this.id = id;
        this.studentId = studentId;
        this.courseId = courseId;
        this.enrollmentDate = enrollmentDate;
        this.status = status;
        this.courseTitle = courseTitle;
        this.category = category;
        this.trainer = trainer;
        this.duration = duration;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public LocalDateTime getEnrollmentDate() {
        return enrollmentDate;
    }

    public void setEnrollmentDate(LocalDateTime enrollmentDate) {
        this.enrollmentDate = enrollmentDate;
    }

    public EnrollmentStatus getStatus() {
        return status;
    }

    public void setStatus(EnrollmentStatus status) {
        this.status = status;
    }

    public String getCourseTitle() {
        return courseTitle;
    }

    public void setCourseTitle(String courseTitle) {
        this.courseTitle = courseTitle;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getTrainer() {
        return trainer;
    }

    public void setTrainer(String trainer) {
        this.trainer = trainer;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }
}
