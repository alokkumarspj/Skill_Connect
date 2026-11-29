# SkillConnect — Final Capstone Project Submission Dossier

**Project Name**: SkillConnect — Online Training & Course Enrollment Platform  
**Developer / Lead**: Alok Kumar  
**Context / Client**: Wipro Capstone Project Evaluation  
**Document Version**: 1.0.0  
**Submission Date**: November 2026  
**Repository**: [https://github.com/alokkumarspj/Skill_Connect.git](https://github.com/alokkumarspj/Skill_Connect.git)  

---

## 1. Executive Summary

**SkillConnect** is a clean, enterprise-aligned full-stack web application developed according to the specifications outlined in the **Wipro Capstone Project Example and Details** document. The platform allows students to explore training programs, search by domain or keyword, view course syllabi, and self-enroll with real-time status tracking. Simultaneously, administrators can manage the course catalog through a secured administrative console.

The implementation prioritizes clean engineering:
1. **Frontend (25%)**: Built with React 18, Vite, Tailwind CSS, Lucide Icons, and design system synthesized via **Stitch MCP**.
2. **Backend Microservices (30%)**: Three Spring Boot 3.x microservices (`course-service`, `enrollment-service`, `auth-service`) with Spring Data JPA and relational databases.
3. **Integration (20%)**: Inter-service communication via **Spring Cloud OpenFeign** with duplicate check guards and stateless **JWT authentication** with role protection.
4. **Testing (10%)**: JUnit 5 and Mockito test suites covering API endpoints, duplicate enrollment blocks, and form validation errors.
5. **Code Quality & Documentation (15%)**: Comprehensive architectural documentation, human-written idiomatic comments, and Docker container orchestration.

---

## 2. Technical System Highlights

| Architectural Layer | Implementation Details | Key Production Highlights |
| :--- | :--- | :--- |
| **Frontend UI** | React 18, Vite, Tailwind CSS, Lucide Icons | Responsive UI, custom hooks (`useAuth`, `useNotification`), client form validation, `ProtectedRoute` role guards, Axios Bearer token injection. |
| **Backend Microservices** | 3 Spring Boot 3.x services (Ports 8081, 8082, 8083) | Domain-driven isolation, Spring Data JPA with MySQL/PostgreSQL/H2 profiles, global `@RestControllerAdvice` error envelopes. |
| **Inter-Service Communication** | Spring Cloud OpenFeign HTTP client | Declarative course existence checks prior to registration persistence, preventing orphaned enrollment records. |
| **Stateless Security** | Spring Security 6 & HMAC-SHA256 JWT | Stateless token authorization filter pipeline, BCrypt password hashing (10 rounds), and granular role guards. |
| **Automated Testing** | 7 JUnit 5 & Mockito automated suites | Validates CRUD endpoints, duplicate enrollment blocks (`uq_student_course`), and authentication integrity. |

---

## 3. Team Responsibilities Breakdown (Section 14)

In accordance with Section 14 of the Wipro specification, the project is structured across standard development roles:

| Member / Responsibility | Focus Area | Deliverables Authored |
| :--- | :--- | :--- |
| **Lead Developer: Alok Kumar** | Overall Architecture & Auth Security | Project planning, system topology, Spring Security 6 stateless JWT provider, AuthController, and Docker containerization. |
| **Frontend Engineering: Mayank Vats** | React / UI Components | React 18, Tailwind CSS design system, Stitch MCP prompts, Navbar, Course Explorer, Enrollments Dashboard, Admin Portal. |
| **Microservices Backend: Abhinav Prabhakar** | Course & Enrollment Services | Course entity, JPA repository, custom search queries, OpenFeign CourseClient, enrollment duplicate checks, and validation DTOs. |
| **Database & QA: Ashmit Sinha** | Testing, Database & Documentation | API documentation, Postman collection, database DDL scripts, seed datasets, JUnit/Mockito tests, and evaluator walkthrough guides. |

---

## 4. Deliverables Verification Checklist (Section 13)

| Deliverable Required | Project Artifact | Status |
| :--- | :--- | :--- |
| **1. Frontend Source Code** | `frontend/` (React + Vite + Tailwind CSS) | Available & Verified (`npm run build` passing) |
| **2. Backend Source Code** | `backend/course-service/`<br>`backend/enrollment-service/`<br>`backend/auth-service/` | Available & Verified (Maven Spring Boot 3.x) |
| **3. Database Script** | `database/schema-mysql.sql`<br>`database/schema-postgres.sql`<br>`database/seed-data.sql` | Available with production DDL & realistic seed data |
| **4. README File** | `README.md` (Root documentation) | Available with architecture diagrams and quick start |
| **5. API Documentation** | `doc/api_reference.md`<br>`tests/api-requests.http`<br>`tests/skillconnect_postman_collection.json` | Available with endpoints, schemas, and Postman v2.1 |
| **6. Screenshots of Major Screens** | `doc/screen_showcase.md` | Available with visual layouts and screen flows |
| **7. Test Cases / Results** | `doc/test_cases_and_results.md` | Available with JUnit 5 & Mockito test matrices |
| **8. Git Repository Link** | `https://github.com/alokkumarspj/Skill_Connect.git` | Active, pushed, and publicly accessible |
| **9. Short Project Demonstration** | `doc/project_demonstration_guide.md`<br>`run-all.ps1` / `run-all.bat` | Available with single-command startup and walkthrough |

---

## 5. Scope Control Confirmation (Section 16)

In alignment with **Section 16 (Scope Control — Moderate Level)**, advanced distributed system complexities that were marked as non-mandatory (Apache Kafka, Kubernetes clusters, Outbox patterns, distributed tracing, complex payment gateways) were deliberately excluded to maintain a robust, functional, and easily demonstrable capstone architecture within the core training syllabus.
