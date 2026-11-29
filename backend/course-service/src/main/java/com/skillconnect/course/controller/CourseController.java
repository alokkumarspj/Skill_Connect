package com.skillconnect.course.controller;

import com.skillconnect.course.dto.ApiResponse;
import com.skillconnect.course.dto.CourseRequestDto;
import com.skillconnect.course.dto.CourseResponseDto;
import com.skillconnect.course.service.CourseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller exposing endpoints for course discovery and management.
 * 
 * Endpoints:
 * - GET    /api/courses
 * - GET    /api/courses/{id}
 * - POST   /api/courses
 * - PUT    /api/courses/{id}
 * - DELETE /api/courses/{id}
 * - GET    /api/courses/categories
 * - GET    /api/courses/{id}/exists (internal microservice check)
 * 
 */
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    /**
     * Retrieve all courses with optional search and category filters.
     */
    @GetMapping
    public ResponseEntity<List<CourseResponseDto>> getAllCourses(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category) {
        List<CourseResponseDto> courses = courseService.getAllCourses(search, category);
        return ResponseEntity.ok(courses);
    }

    /**
     * Retrieve a specific course by its unique identifier.
     */
    @GetMapping("/{id}")
    public ResponseEntity<CourseResponseDto> getCourseById(@PathVariable Long id) {
        CourseResponseDto course = courseService.getCourseById(id);
        return ResponseEntity.ok(course);
    }

    /**
     * Create a new training course (Admin action).
     */
    @PostMapping
    public ResponseEntity<ApiResponse<CourseResponseDto>> createCourse(
            @Valid @RequestBody CourseRequestDto requestDto) {
        CourseResponseDto created = courseService.createCourse(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Course created successfully", created));
    }

    /**
     * Update an existing course (Admin action).
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CourseResponseDto>> updateCourse(
            @PathVariable Long id,
            @Valid @RequestBody CourseRequestDto requestDto) {
        CourseResponseDto updated = courseService.updateCourse(id, requestDto);
        return ResponseEntity.ok(ApiResponse.success("Course updated successfully", updated));
    }

    /**
     * Delete a course from the catalog (Admin action).
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return ResponseEntity.ok(ApiResponse.success("Course deleted successfully"));
    }

    /**
     * Retrieve distinct categories for frontend filter pills.
     */
    @GetMapping("/categories")
    public ResponseEntity<List<String>> getCategories() {
        return ResponseEntity.ok(courseService.getDistinctCategories());
    }

    /**
     * Internal endpoint invoked by enrollment-service to verify course existence.
     */
    @GetMapping("/{id}/exists")
    public ResponseEntity<Boolean> checkCourseExists(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.checkCourseExists(id));
    }
}
