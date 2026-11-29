# SkillConnect — Screen Layout & Visual Showcase Guide

**Developer**: Alok Kumar  
**Client / Context**: Wipro Capstone Project  
**UI Framework**: React 18 + Vite + Tailwind CSS + Lucide Icons  
**Design Synthesized via**: Stitch MCP  

---

## 1. Screen 1: Landing & Hero Portal (`/`)

The landing page welcomes learners with high-contrast typography, live platform metrics, and quick action buttons.

```
+-----------------------------------------------------------------------------------------+
| [GraduationCap] SkillConnect  [Explore Courses] [My Enrollments]     [Sign In] [Register] |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|                    (Sparkles) Wipro Full-Stack Capstone Architecture                     |
|                                                                                         |
|                   Master In-Demand Skills with Real-World Engineering                    |
|                                                                                         |
|       SkillConnect connects students with hands-on, enterprise-grade training            |
|       programs in Spring Boot Microservices, Modern React, Cloud, and Data Science.      |
|                                                                                         |
|                   [ Explore Courses -> ]   [ Student & Admin Login ]                    |
|                                                                                         |
|  +--------------------+--------------------+--------------------+--------------------+  |
|  |     6+ Courses     |   3 Microservices  |   100% Practical   |  JWT Role Security |  |
|  +--------------------+--------------------+--------------------+--------------------+  |
|                                                                                         |
|  Features:                                                                              |
|  +------------------------+  +------------------------+  +---------------------------+  |
|  | [Zap] Microservices    |  | [Shield] Role Security |  | [Users] Instant Enroll    |  |
|  | Decoupled Course and   |  | Stateless JWT tokens   |  | One-click course          |  |
|  | Enrollment with Feign  |  | guarding admin CRUD    |  | registration & dashboard  |  |
|  +------------------------+  +------------------------+  +---------------------------+  |
+-----------------------------------------------------------------------------------------+
```

---

## 2. Screen 2: Authentication & Demo Login (`/login`)

Features quick-fill buttons for both Student and Administrator evaluator walkthroughs.

```
+-----------------------------------------------------------------------------------------+
|                                  +-------------------+                                  |
|                                  |  [GraduationCap]  |                                  |
|                                  | Sign In to Portal |                                  |
|                                  +-------------------+                                  |
|                                                                                         |
|                   +-----------------------------------------------+                     |
|                   |       ONE-CLICK EVALUATOR DEMO ACCOUNTS       |                     |
|                   |    [ Student Demo ]        [ Admin Demo ]     |                     |
|                   +-----------------------------------------------+                     |
|                                                                                         |
|                   Email Address *                                                       |
|                   [ (Mail) alok.kumar@example.com                ]                     |
|                                                                                         |
|                   Password *                                                            |
|                   [ (Lock) ******************                     ]                     |
|                                                                                         |
|                   [                  Sign In                      ]                     |
|                                                                                         |
|                   Don't have an account? Register here                                  |
+-----------------------------------------------------------------------------------------+
```

---

## 3. Screen 3: Course Catalog & Real-Time Discovery (`/courses`)

The central student learning portal with real-time keyword search and category filter pills.

```
+-----------------------------------------------------------------------------------------+
| Explore Training Courses                                                                |
| Discover industry-aligned courses with direct mentor support.                           |
|                                                                                         |
| [(Search) Search by course title or keyword (e.g. Spring, React, AWS)...             ]  |
|                                                                                         |
| [All]  [Web Development]  [Frontend Development]  [Cloud Computing]  [Data Science]     |
|-----------------------------------------------------------------------------------------|
|                                                                                         |
| +-------------------------+ +-------------------------+ +-------------------------+     |
| | [Web Development]       | | [Frontend]    [Enrolled]| | [Cloud Computing]       |     |
| | Full Stack Java with    | | Modern React Masterclass| | Cloud Microservices AWS |     |
| | Spring Boot 3           | | React 18, Vite, Hooks,  | | Docker, ECS, OpenFeign, |     |
| | Enterprise microservice | | Tailwind, and Redux.    | | API Gateway pipelines.  |     |
| | architectures and JPA.  | |                         | |                         |     |
| | Trainer: Rajesh Kulkarni| | Trainer: Sneha Iyer     | | Trainer: Vikram Malhotra|     |
| | Duration: 8 Weeks       | | Duration: 6 Weeks       | | Duration: 10 Weeks      |     |
| | Fee: Rs 4,999.00        | | Fee: Rs 3,999.00        | | Fee: Rs 6,499.00        |     |
| | [Details]   [Enroll ->] | | [Details]      [Active] | | [Details]   [Enroll ->] |     |
| +-------------------------+ +-------------------------+ +-------------------------+     |
+-----------------------------------------------------------------------------------------+
```

---

## 4. Screen 4: Detailed Course View Modal

Presents complete curriculum, trainer details, prerequisites, and dynamic enrollment action.

```
+-----------------------------------------------------------------------------------------+
| +-------------------------------------------------------------------------------------+ |
| | [Web Development]                                                               (X) | |
| | Full Stack Java Development with Spring Boot                                        | |
| |                                                                                     | |
| | [Trainer: Rajesh Kulkarni]   [Duration: 8 Weeks]   [Credential: Verified Cert]      | |
| |                                                                                     | |
| | Description & Objectives:                                                           | |
| | Master enterprise backend architectures with Spring Boot 3, Spring Data JPA,        | |
| | Hibernate, REST microservices, and OpenFeign inter-service communication.           | |
| |                                                                                     | |
| | What You Will Learn:                                                                | |
| | (/) Industry-standard microservice design     (/) Secure REST APIs & JPA            | |
| | (/) Hands-on unit tests with JUnit 5          (/) Production deployment best practice| |
| |                                                                                     | |
| | Total Tuition: Rs 4,999.00                       [ Close ]    [ Enroll Now -> ]     | |
| +-------------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------------+
```

---

## 5. Screen 5: Student "My Enrollments" Dashboard (`/my-enrollments`)

Maintains the student's active course subscriptions, registration dates, and completion status.

```
+-----------------------------------------------------------------------------------------+
| My Enrollments                                                        [ 2 Courses ]     |
| Welcome back, Alok Kumar. Track your ongoing training cohorts.                         |
|-----------------------------------------------------------------------------------------|
|                                                                                         |
| +-------------------------------------------------------------------------------------+ |
| | [Web Development]  (* Active Enrollment)                                            | |
| | Full Stack Java Development with Spring Boot                                        | |
| | (User) Trainer: Rajesh Kulkarni   (Clock) Duration: 8 Weeks   (Cal) Enrolled: Nov 20| |
| |                                                                      [ Unenroll ]   | |
| +-------------------------------------------------------------------------------------+ |
|                                                                                         |
| +-------------------------------------------------------------------------------------+ |
| | [Frontend Development]  (* Active Enrollment)                                       | |
| | Modern React & Frontend Engineering Masterclass                                     | |
| | (User) Trainer: Sneha Iyer        (Clock) Duration: 6 Weeks   (Cal) Enrolled: Nov 22| |
| |                                                                      [ Unenroll ]   | |
| +-------------------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------------------+
```

---

## 6. Screen 6: Administrator Course Management Console (`/admin`)

Data table allowing administrators to add new courses, edit existing ones, or retire outdated offerings.

```
+-----------------------------------------------------------------------------------------+
| (Shield) Course Management Console                       [ + Add New Course ]           |
| Administrative suite for publishing and modifying training programs.                   |
| [(Search) Search catalog by title...                               ]                    |
|-----------------------------------------------------------------------------------------|
| Course Title & Category        | Trainer         | Duration | Fee         | Actions     |
|--------------------------------|-----------------|----------|-------------|-------------|
| Full Stack Java (Spring Boot)  | Rajesh Kulkarni | 8 Weeks  | Rs 4,999.00 | [Edit] [Del]|
| Modern React Masterclass       | Sneha Iyer      | 6 Weeks  | Rs 3,999.00 | [Edit] [Del]|
| Cloud Microservices on AWS     | Vikram Malhotra | 10 Weeks | Rs 6,499.00 | [Edit] [Del]|
| Python for Data Science        | Dr. Ananya Roy  | 8 Weeks  | Rs 4,500.00 | [Edit] [Del]|
| DevOps Essentials (CI/CD)      | Karthik Raman   | 4 Weeks  | Rs 3,200.00 | [Edit] [Del]|
+-----------------------------------------------------------------------------------------+
```
