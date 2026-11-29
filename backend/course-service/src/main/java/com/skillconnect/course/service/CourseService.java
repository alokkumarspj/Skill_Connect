package com.skillconnect.course.service;

import com.skillconnect.course.dto.CourseRequestDto;
import com.skillconnect.course.dto.CourseResponseDto;

import java.util.List;

/**
 * Service contract for Course business logic.
 * 
 */
public interface CourseService {

    List<CourseResponseDto> getAllCourses(String search, String category);

    CourseResponseDto getCourseById(Long id);

    CourseResponseDto createCourse(CourseRequestDto dto);

    CourseResponseDto updateCourse(Long id, CourseRequestDto dto);

    void deleteCourse(Long id);

    boolean checkCourseExists(Long id);

    List<String> getDistinctCategories();
}
