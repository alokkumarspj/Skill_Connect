package com.skillconnect.auth.exception;

/**
 * Thrown when login authentication fails due to incorrect email or password.
 * 
 */
public class InvalidCredentialsException extends RuntimeException {

    public InvalidCredentialsException(String message) {
        super(message);
    }
}
