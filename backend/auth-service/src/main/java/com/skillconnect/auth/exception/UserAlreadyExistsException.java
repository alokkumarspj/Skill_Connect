package com.skillconnect.auth.exception;

/**
 * Thrown when trying to register with an email that is already registered.
 * 
 */
public class UserAlreadyExistsException extends RuntimeException {

    public UserAlreadyExistsException(String message) {
        super(message);
    }
}
