package com.skillconnect.enrollment.client;

import com.skillconnect.enrollment.dto.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * Declarative HTTP Feign Client for Course Microservice.
 * Communicates with course-service (Port 8081).
 * 
 */
@FeignClient(name = "course-service", url = "${application.course-service.url:http://localhost:8081}")
public interface CourseClient {

    @GetMapping("/api/courses/{id}")
    CourseDto getCourseById(@PathVariable("id") Long id);

    @GetMapping("/api/courses/{id}/exists")
    boolean checkCourseExists(@PathVariable("id") Long id);
}
