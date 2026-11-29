package com.skillconnect.course.service.impl;

import com.skillconnect.course.dto.CourseRequestDto;
import com.skillconnect.course.dto.CourseResponseDto;
import com.skillconnect.course.entity.Course;
import com.skillconnect.course.exception.CourseNotFoundException;
import com.skillconnect.course.repository.CourseRepository;
import com.skillconnect.course.service.CourseService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service implementation containing course business logic, search filters,
 * and entity-to-DTO conversion.
 * 
 */
@Service
@Transactional
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepository;

    public CourseServiceImpl(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseResponseDto> getAllCourses(String search, String category) {
        List<Course> courses;
        boolean hasCategory = category != null && !category.trim().isEmpty() && !category.equalsIgnoreCase("All");
        boolean hasSearch = search != null && !search.trim().isEmpty();

        if (hasCategory && hasSearch) {
            courses = courseRepository.findByCategoryIgnoreCaseAndTitleContainingIgnoreCase(category.trim(), search.trim());
        } else if (hasCategory) {
            courses = courseRepository.findByCategoryIgnoreCase(category.trim());
        } else if (hasSearch) {
            courses = courseRepository.findByTitleContainingIgnoreCase(search.trim());
        } else {
            courses = courseRepository.findAll();
        }

        return courses.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public CourseResponseDto getCourseById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException(id));
        return mapToDto(course);
    }

    @Override
    public CourseResponseDto createCourse(CourseRequestDto dto) {
        Course course = new Course();
        updateEntityFromDto(course, dto);
        Course saved = courseRepository.save(course);
        return mapToDto(saved);
    }

    @Override
    public CourseResponseDto updateCourse(Long id, CourseRequestDto dto) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException(id));
        updateEntityFromDto(course, dto);
        Course updated = courseRepository.save(course);
        return mapToDto(updated);
    }

    @Override
    public void deleteCourse(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new CourseNotFoundException(id);
        }
        courseRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean checkCourseExists(Long id) {
        return courseRepository.existsById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<String> getDistinctCategories() {
        return courseRepository.findDistinctCategories();
    }

    // Helper methods for DTO conversion
    private CourseResponseDto mapToDto(Course c) {
        return new CourseResponseDto(
                c.getId(),
                c.getTitle(),
                c.getCategory(),
                c.getDescription(),
                c.getDuration(),
                c.getTrainer(),
                c.getFee(),
                c.getCreatedAt(),
                c.getUpdatedAt()
        );
    }

    private void updateEntityFromDto(Course course, CourseRequestDto dto) {
        course.setTitle(dto.getTitle());
        course.setCategory(dto.getCategory());
        course.setDescription(dto.getDescription());
        course.setDuration(dto.getDuration());
        course.setTrainer(dto.getTrainer());
        course.setFee(dto.getFee());
    }
}
