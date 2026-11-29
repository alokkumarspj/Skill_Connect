-- ============================================================================
-- Project: SkillConnect — Online Training & Course Enrollment Platform
-- Developer: Alok Kumar
-- Client / Context: Wipro Capstone Project
-- File: seed-data.sql
-- Description: Realistic initial seed records for testing and demonstration.
--              Contains Admin user, Students, Course catalog across multiple
--              domains, and initial enrollment records.
-- Note: Default password for all seed accounts is: Password@123
-- ============================================================================

USE skillconnect_db;

-- ----------------------------------------------------------------------------
-- 1. Insert Initial Users
-- BCrypt password hash corresponds to: Password@123
-- ----------------------------------------------------------------------------
INSERT INTO users (id, name, email, password, role) VALUES
(1, 'System Administrator', 'admin@skillconnect.com', '$2a$10$qtnQIN.kj0sEKW3.yx/39OgyuqsswlkXVBEwaf12cMGT3UjvocZ8O', 'ROLE_ADMIN'),
(2, 'Alok Kumar', 'alok.kumar@example.com', '$2a$10$qtnQIN.kj0sEKW3.yx/39OgyuqsswlkXVBEwaf12cMGT3UjvocZ8O', 'ROLE_STUDENT'),
(3, 'Priya Patel', 'priya.patel@example.com', '$2a$10$qtnQIN.kj0sEKW3.yx/39OgyuqsswlkXVBEwaf12cMGT3UjvocZ8O', 'ROLE_STUDENT'),
(4, 'Rohit Sharma', 'rohit.sharma@example.com', '$2a$10$qtnQIN.kj0sEKW3.yx/39OgyuqsswlkXVBEwaf12cMGT3UjvocZ8O', 'ROLE_STUDENT')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ----------------------------------------------------------------------------
-- 2. Insert Training Course Catalog
-- ----------------------------------------------------------------------------
INSERT INTO courses (id, title, category, description, duration, trainer, fee) VALUES
(1, 'Full Stack Java Development with Spring Boot', 'Web Development', 
 'Comprehensive enterprise backend training covering Spring Boot 3, Spring Data JPA, Hibernate, REST microservices architecture, and MySQL persistence.', 
 '8 Weeks', 'Rajesh Kulkarni', 4999.00),

(2, 'Modern React & Frontend Engineering Masterclass', 'Frontend Development', 
 'Learn React 18, Vite, Tailwind CSS, Hooks state patterns, React Router DOM, and Axios HTTP client integration for enterprise web apps.', 
 '6 Weeks', 'Sneha Iyer', 3999.00),

(3, 'Cloud Native Microservices on Docker & AWS', 'Cloud Computing', 
 'Containerize Java microservices with Docker, configure inter-service communication with OpenFeign, and deploy to AWS Elastic Container Service.', 
 '10 Weeks', 'Vikram Malhotra', 6499.00),

(4, 'Python for Data Science & Machine Learning', 'Data Science', 
 'Hands-on practical data processing with NumPy, Pandas, exploratory data analysis, and predictive modeling using Scikit-Learn.', 
 '8 Weeks', 'Dr. Ananya Roy', 4500.00),

(5, 'DevOps Essentials: CI/CD Pipelines with GitHub Actions', 'DevOps', 
 'End-to-end continuous integration and deployment with automated unit testing, container registry publishing, and automated cloud deployments.', 
 '4 Weeks', 'Karthik Raman', 3200.00),

(6, 'Building Resilient REST APIs with Spring Security & JWT', 'Cybersecurity', 
 'Master stateless authentication, JWT token validation filters, BCrypt password hashing, and role-based access control for modern APIs.', 
 '5 Weeks', 'Amitabh Sengupta', 4200.00)
ON DUPLICATE KEY UPDATE title = VALUES(title);

-- ----------------------------------------------------------------------------
-- 3. Insert Initial Active Student Enrollments
-- ----------------------------------------------------------------------------
INSERT INTO enrollments (id, student_id, course_id, enrollment_date, status) VALUES
(1, 2, 1, '2026-11-15 10:30:00', 'ENROLLED'),
(2, 2, 2, '2026-11-20 14:15:00', 'ENROLLED'),
(3, 3, 3, '2026-11-22 09:45:00', 'ENROLLED'),
(4, 4, 1, '2026-11-25 16:00:00', 'ENROLLED')
ON DUPLICATE KEY UPDATE status = VALUES(status);
