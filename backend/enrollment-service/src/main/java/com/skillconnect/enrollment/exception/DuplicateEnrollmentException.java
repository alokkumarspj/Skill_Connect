package com.skillconnect.enrollment.exception;

/**
 * Thrown when a student attempts to enroll in a course they are already registered for.
 * 
 */
public class DuplicateEnrollmentException extends RuntimeException {

    public DuplicateEnrollmentException(String message) {
        super(message);
    }
}
