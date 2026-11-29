package com.skillconnect.enrollment;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * SkillConnect - Enrollment Microservice
 * 
 * Handles course subscriptions, duplicate validation, and inter-service
 * course verification via Spring Cloud OpenFeign.
 * 
 */
@SpringBootApplication
@EnableFeignClients
public class EnrollmentServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(EnrollmentServiceApplication.class, args);
    }
}
