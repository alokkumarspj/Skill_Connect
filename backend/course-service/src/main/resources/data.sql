-- Initial course catalog pre-seeded for immediate out-of-the-box demonstration
-- Developer: Alok Kumar
INSERT INTO courses (title, category, description, duration, trainer, fee, created_at, updated_at) VALUES
('Full Stack Java Development with Spring Boot', 'Web Development', 'Master enterprise backend architectures with Spring Boot 3, Spring Data JPA, Hibernate, and REST microservices.', '8 Weeks', 'Rajesh Kulkarni', 4999.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Modern React & Redux Toolkit Masterclass', 'Frontend Development', 'Learn React 18, React Router v6, Tailwind CSS, component state management, and modern hook design patterns.', '6 Weeks', 'Sneha Iyer', 3999.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Cloud Native Microservices on AWS & Docker', 'Cloud Computing', 'Deploy scalable Spring Boot applications on AWS ECS, Docker containers, API Gateways, and monitoring pipelines.', '10 Weeks', 'Vikram Malhotra', 6499.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Python for Data Science & Machine Learning', 'Data Science', 'Comprehensive data analysis with NumPy, Pandas, Scikit-Learn, and introductory neural network modeling.', '8 Weeks', 'Dr. Ananya Roy', 4500.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('DevOps Essentials: CI/CD Pipelines with GitHub Actions', 'DevOps', 'End-to-end continuous integration and deployment with automated testing, container registries, and Linux administration.', '4 Weeks', 'Karthik Raman', 3200.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
