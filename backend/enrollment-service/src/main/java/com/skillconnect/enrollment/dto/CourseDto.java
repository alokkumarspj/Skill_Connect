package com.skillconnect.enrollment.dto;

import java.math.BigDecimal;

/**
 * Data transfer object representing course data returned by Course Service.
 * 
 */
public class CourseDto {

    private Long id;
    private String title;
    private String category;
    private String description;
    private String duration;
    private String trainer;
    private BigDecimal fee;

    public CourseDto() {
    }

    public CourseDto(Long id, String title, String category, String description, String duration, String trainer, BigDecimal fee) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.description = description;
        this.duration = duration;
        this.trainer = trainer;
        this.fee = fee;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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
