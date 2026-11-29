package com.skillconnect.course;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillconnect.course.dto.CourseRequestDto;
import com.skillconnect.course.dto.CourseResponseDto;
import com.skillconnect.course.service.CourseService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Collections;

import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Controller tests for Course Service endpoints.
 * Demonstrates course creation, retrieval, and validation errors.
 * 
 */
@WebMvcTest
public class CourseControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private CourseService courseService;

    @Test
    @DisplayName("Test 1: Successful Course Retrieval")
    public void testGetAllCourses_Success() throws Exception {
        CourseResponseDto course = new CourseResponseDto(
                1L,
                "Full Stack Java Development",
                "Web Development",
                "Spring Boot and React",
                "8 Weeks",
                "Rajesh Kulkarni",
                BigDecimal.valueOf(4999.00),
                LocalDateTime.now(),
                LocalDateTime.now()
        );

        when(courseService.getAllCourses(null, null)).thenReturn(Collections.singletonList(course));

        mockMvc.perform(get("/api/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title", is("Full Stack Java Development")))
                .andExpect(jsonPath("$[0].category", is("Web Development")))
                .andExpect(jsonPath("$[0].fee", is(4999.0)));
    }

    @Test
    @DisplayName("Test 2: Successful Course Creation")
    public void testCreateCourse_Success() throws Exception {
        CourseRequestDto request = new CourseRequestDto(
                "Modern React & TypeScript",
                "Frontend",
                "Build modern web apps",
                "6 Weeks",
                "Sneha Iyer",
                BigDecimal.valueOf(3999.00)
        );

        CourseResponseDto response = new CourseResponseDto(
                2L,
                request.getTitle(),
                request.getCategory(),
                request.getDescription(),
                request.getDuration(),
                request.getTrainer(),
                request.getFee(),
                LocalDateTime.now(),
                LocalDateTime.now()
        );

        when(courseService.createCourse(any(CourseRequestDto.class))).thenReturn(response);

        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success", is(true)))
                .andExpect(jsonPath("$.data.title", is("Modern React & TypeScript")))
                .andExpect(jsonPath("$.data.trainer", is("Sneha Iyer")));
    }

    @Test
    @DisplayName("Test 3: Course Creation Fails on Missing Required Fields")
    public void testCreateCourse_ValidationError() throws Exception {
        // Missing title, category, trainer, and fee
        CourseRequestDto invalidRequest = new CourseRequestDto();

        mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error", is("Bad Request")));
    }
}
