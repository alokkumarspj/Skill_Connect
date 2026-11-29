package com.skillconnect.course.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

/**
 * Request payload for creating or updating a course.
 * Includes Jakarta Bean Validation annotations.
 * 
 */
public class CourseRequestDto {

    @NotBlank(message = "Course title is mandatory")
    @Size(min = 3, max = 150, message = "Title must be between 3 and 150 characters")
    private String title;

    @NotBlank(message = "Category is mandatory")
    @Size(max = 80, message = "Category name must not exceed 80 characters")
    private String category;

    private String description;

    @NotBlank(message = "Duration is mandatory (e.g. 6 Weeks, 40 Hours)")
    private String duration;

    @NotBlank(message = "Trainer name is mandatory")
    private String trainer;

    @NotNull(message = "Fee is mandatory")
    @DecimalMin(value = "0.0", inclusive = true, message = "Fee cannot be negative")
    private BigDecimal fee;

    public CourseRequestDto() {
    }

    public CourseRequestDto(String title, String category, String description, String duration, String trainer, BigDecimal fee) {
        this.title = title;
        this.category = category;
        this.description = description;
        this.duration = duration;
        this.trainer = trainer;
        this.fee = fee;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getTrainer() {
        return trainer;
    }

    public void setTrainer(String trainer) {
        this.trainer = trainer;
    }

    public BigDecimal getFee() {
        return fee;
    }

    public void setFee(BigDecimal fee) {
        this.fee = fee;
    }
}
