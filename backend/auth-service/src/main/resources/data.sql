-- Initial User Accounts for SkillConnect Demo
-- Developer: Alok Kumar
-- Default password for all seed accounts is: Password@123
INSERT INTO users (name, email, password, role, created_at) VALUES
('System Administrator', 'admin@skillconnect.com', '$2a$10$qtnQIN.kj0sEKW3.yx/39OgyuqsswlkXVBEwaf12cMGT3UjvocZ8O', 'ROLE_ADMIN', CURRENT_TIMESTAMP),
('Alok Kumar', 'alok.kumar@example.com', '$2a$10$qtnQIN.kj0sEKW3.yx/39OgyuqsswlkXVBEwaf12cMGT3UjvocZ8O', 'ROLE_STUDENT', CURRENT_TIMESTAMP),
('Priya Patel', 'priya.patel@example.com', '$2a$10$qtnQIN.kj0sEKW3.yx/39OgyuqsswlkXVBEwaf12cMGT3UjvocZ8O', 'ROLE_STUDENT', CURRENT_TIMESTAMP);
