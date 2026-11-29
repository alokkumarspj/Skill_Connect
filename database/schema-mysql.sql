-- ============================================================================
-- Project: SkillConnect — Online Training & Course Enrollment Platform
-- Developer: Alok Kumar
-- Client / Context: Wipro Capstone Project
-- Target Database: MySQL 8.0+
-- File: schema-mysql.sql
-- Description: Production DDL schema creating database, tables, indexes,
--              and integrity constraints for users, courses, and enrollments.
-- ============================================================================

-- Create database if not existing with UTF-8 character encoding
CREATE DATABASE IF NOT EXISTS skillconnect_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE skillconnect_db;

-- Safely drop tables in reverse dependency order if resetting during testing
-- Note: Commented out by default to prevent accidental data loss in production.
-- DROP TABLE IF EXISTS enrollments;
-- DROP TABLE IF EXISTS courses;
-- DROP TABLE IF EXISTS users;

-- ----------------------------------------------------------------------------
-- 1. Users Table
-- Handles authentication, student profiles, and administrator roles.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL COMMENT 'Full display name of user or administrator',
    email VARCHAR(150) NOT NULL UNIQUE COMMENT 'Unique login email address',
    password VARCHAR(255) NOT NULL COMMENT 'BCrypt-hashed password string',
    role VARCHAR(20) NOT NULL DEFAULT 'ROLE_STUDENT' COMMENT 'Allowed: ROLE_STUDENT, ROLE_ADMIN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Account registration timestamp',
    
    -- Index on email to accelerate login lookup queries
    INDEX idx_users_email (email)
) ENGINE=InnoDB COMMENT='Registered user and admin authentication accounts';

-- ----------------------------------------------------------------------------
-- 2. Courses Table
-- Stores the catalog of training courses managed by instructors & admins.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL COMMENT 'Course title headline',
    category VARCHAR(80) NOT NULL COMMENT 'Course domain (e.g. Web Development, Cloud, Data Science)',
    description TEXT COMMENT 'Detailed curriculum description and prerequisites',
    duration VARCHAR(50) NOT NULL COMMENT 'Program duration (e.g., 6 Weeks, 40 Hours)',
    trainer VARCHAR(100) NOT NULL COMMENT 'Lead instructor / trainer name',
    fee DECIMAL(10, 2) NOT NULL DEFAULT 0.00 COMMENT 'Course enrollment fee in INR',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Record creation timestamp',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Last modification timestamp',
    
    -- Composite index and search indexes for performant course browsing
    INDEX idx_courses_category (category),
    INDEX idx_courses_title (title)
) ENGINE=InnoDB COMMENT='Course catalog and curriculum metadata';

-- ----------------------------------------------------------------------------
-- 3. Enrollments Table
-- Maintains student course subscriptions and lifecycle status.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS enrollments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL COMMENT 'Foreign key reference to users.id',
    course_id BIGINT NOT NULL COMMENT 'Foreign key reference to courses.id',
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Date and time when enrollment occurred',
    status VARCHAR(30) NOT NULL DEFAULT 'ENROLLED' COMMENT 'Status: ENROLLED, IN_PROGRESS, COMPLETED, CANCELLED',
    
    -- Prevent duplicate registrations by the same student in the same course
    CONSTRAINT uq_student_course UNIQUE (student_id, course_id),
    
    -- Foreign key constraints for relational integrity
    CONSTRAINT fk_enrollment_user FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_enrollment_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    
    -- Fast query indexes for "My Enrollments" and course subscriber queries
    INDEX idx_enrollment_student (student_id),
    INDEX idx_enrollment_course (course_id)
) ENGINE=InnoDB COMMENT='Student course enrollment registrations';
