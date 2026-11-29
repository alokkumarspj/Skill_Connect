package com.skillconnect.course.exception;

/**
 * Thrown when a requested course does not exist in the database.
 * 
 */
public class CourseNotFoundException extends RuntimeException {

    public CourseNotFoundException(String message) {
        super(message);
    }

    public CourseNotFoundException(Long courseId) {
        super("Course not found with id: " + courseId);
    }
}
