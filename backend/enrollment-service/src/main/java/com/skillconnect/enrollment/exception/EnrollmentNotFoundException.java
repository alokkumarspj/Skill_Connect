package com.skillconnect.enrollment.exception;

/**
 * Thrown when an enrollment record is not found.
 * 
 */
public class EnrollmentNotFoundException extends RuntimeException {

    public EnrollmentNotFoundException(String message) {
        super(message);
    }

    public EnrollmentNotFoundException(Long id) {
        super("Enrollment record not found with id: " + id);
    }
}
