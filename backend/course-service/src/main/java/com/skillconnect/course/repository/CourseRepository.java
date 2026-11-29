package com.skillconnect.course.repository;

import com.skillconnect.course.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Data access repository for Course entity.
 * 
 */
@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    // Search by keyword in title (case insensitive)
    List<Course> findByTitleContainingIgnoreCase(String keyword);

    // Filter by category (case insensitive)
    List<Course> findByCategoryIgnoreCase(String category);

    // Filter by both category and title keyword
    List<Course> findByCategoryIgnoreCaseAndTitleContainingIgnoreCase(String category, String keyword);

    // Retrieve unique list of distinct categories for frontend filter pills
    @Query("SELECT DISTINCT c.category FROM Course c ORDER BY c.category ASC")
    List<String> findDistinctCategories();
}
