# SkillConnect — Enterprise Distributed Online Training & Course Enrollment Platform

<p align="center">
  <img src="doc/figures/fig3_1_architecture.png" alt="SkillConnect System Architecture" width="850" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Spring_Boot-3.2.0-brightgreen.svg?logo=spring&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/Spring_Cloud-OpenFeign-blue.svg?logo=spring&logoColor=white" alt="Spring Cloud" />
  <img src="https://img.shields.io/badge/Security-Spring_Security_6_%2B_JWT-red.svg?logo=jsonwebtokens&logoColor=white" alt="Spring Security" />
  <img src="https://img.shields.io/badge/Frontend-React_18_%2B_Vite-61DAFB.svg?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Styling-Tailwind_CSS_3-38B2AC.svg?logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Design_System-Stitch_MCP-8B5CF6.svg" alt="Stitch MCP" />
  <img src="https://img.shields.io/badge/Database-MySQL_8_%2F_PostgreSQL_%2F_H2-orange.svg?logo=mysql&logoColor=white" alt="Database" />
  <img src="https://img.shields.io/badge/Tests-7%20Passed%20(100%25)-success.svg" alt="Tests" />
</p>

---

**Lead Developer / Author**: **Alok Kumar**  
**Academic / Training Context**: Wipro Talent Transformation Capstone Project  
**Repository**: [https://github.com/alokkumarspj/Skill_Connect.git](https://github.com/alokkumarspj/Skill_Connect.git)  
**Submission Dossier & Report**: [doc/CAPSTONE_PROJECT_REPORT.md](doc/CAPSTONE_PROJECT_REPORT.md) | [SkillConnect_Capstone_Project_Report.docx](doc/SkillConnect_Capstone_Project_Report.docx)

---

## 📌 Executive Summary

**SkillConnect** is an enterprise-grade full-stack digital training and course enrollment platform developed in strict alignment with the **Wipro Capstone Project Specification**. The system resolves common monolithic bottlenecks by decomposing core responsibilities into autonomous Spring Boot microservices interacting over synchronous OpenFeign contracts and stateless JWT authentication filter chains.

### Key Capabilities
- **Student Persona**:
  - Browse course catalogs with keyword search and domain filtering (Web Development, Cloud, Data Science, DevOps, Cybersecurity).
  - Inspect comprehensive syllabus details, instructor credentials, and tuition fees.
  - Self-enroll in courses with real-time duplicate prevention (`uq_student_course`).
  - Track active enrollments in a dedicated student dashboard.
- **Administrator Persona**:
  - Secure access to the Admin Console (`/admin`) guarded by `ROLE_ADMIN`.
  - Add new courses with client and server-side Jakarta Bean Validation.
  - Update course fees, trainers, and curricula in real time.
  - Safeguarded course deletion with modal confirmation.

---

## 🏛️ System Architecture & Diagrams

The system architecture features presentation-style diagrams:

### 1. High-Level Distributed Architecture
The platform is partitioned into three decoupled tiers: presentation SPA, microservices backend, and relational persistence.

<p align="center">
  <img src="doc/figures/fig3_1_architecture.png" alt="Figure 3.1: Distributed Microservices Topology" width="800" />
</p>

### 2. Synchronous Inter-Service Communication (OpenFeign)
The `enrollment-service` verifies course existence directly with `course-service` via a declarative Spring Cloud OpenFeign client prior to persisting registrations:

<p align="center">
  <img src="doc/figures/fig3_2_inter_service_flow.png" alt="Figure 3.2: OpenFeign Sequence Flow" width="800" />
</p>

### 3. Relational Entity-Relationship (ER) Schema Model
Normalized relational database tables with composite uniqueness constraints preventing duplicate subscriptions:

<p align="center">
  <img src="doc/figures/fig3_3_er_diagram.png" alt="Figure 3.3: Relational ER Model" width="800" />
</p>

### 4. Stateless JWT Authentication & Security Pipeline
Spring Security 6 filter chain extracting user claims and role authorities from HMAC-SHA256 Bearer tokens:

<p align="center">
  <img src="doc/figures/fig3_4_jwt_security_flow.png" alt="Figure 3.4: Stateless JWT Security Flow" width="800" />
</p>

---

## 🚀 Microservices Breakdown

| Service Name | Port | Primary Responsibilities | Database / Entities |
| :--- | :---: | :--- | :--- |
| **`auth-service`** | `8083` | Stateless authentication, BCrypt password hashing, HMAC-SHA256 JWT generation, and role authorization. | `users` table (`ROLE_STUDENT`, `ROLE_ADMIN`) |
| **`course-service`** | `8081` | Course catalog CRUD, title search, category filtering, and inter-service existence checks (`/api/courses/{id}/exists`). | `courses` table |
| **`enrollment-service`** | `8082` | Student registration engine, duplicate enrollment prevention, OpenFeign client, and student enrollment history. | `enrollments` table (`uq_student_course`) |
| **`frontend`** | `5173` | React 18 Single Page Application, Tailwind CSS design system synthesized via Stitch MCP, Axios interceptors. | LocalStorage session |

---

## ⚡ Quick Start & Runbooks

### Option 1: Single-Command Local Launch (Recommended)

All services can be launched concurrently in dedicated terminal windows with pre-configured demo datasets:

- **PowerShell (Windows)**:
  ```powershell
  .\run-all.ps1
  ```
- **Windows Command Prompt (CMD)**:
  ```cmd
  run-all.bat
  ```

### Option 2: Docker Multi-Container Orchestration

Run the complete stack (MySQL 8 + 3 Backend Microservices + Nginx React Frontend) in containerized isolation:

```bash
docker-compose up --build
```
- **Frontend SPA**: `http://localhost:3000` (or `http://localhost:5173` if running Vite directly)
- **Course Service**: `http://localhost:8081`
- **Enrollment Service**: `http://localhost:8082`
- **Auth Service**: `http://localhost:8083`
- **MySQL Database**: `localhost:3306` (Database: `skillconnect_db`, User: `root`, Password: `root`)

---

## 🔑 Pre-Seeded Demonstration Accounts

| Role | Display Name | Email Address | Password | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | Alok Kumar | `alok.kumar@example.com` | `Password@123` | Course discovery, enrollment, and dashboard verification |
| **Admin** | System Administrator | `admin@skillconnect.com` | `Password@123` | Full course management console (Create, Edit, Delete) |
| **Student** | Priya Patel | `priya.patel@example.com` | `Password@123` | Secondary student account for multi-user testing |

*(Quick-fill demo buttons are provided on the login page for instant one-click evaluator sign-in)*

---

## 🧪 Automated Testing & Quality Assurance

The codebase includes automated unit and mock tests achieving a **100% pass rate** across all suites:

```bash
# Run tests for each microservice
cd backend/course-service && ./mvnw test
cd backend/enrollment-service && ./mvnw test
cd backend/auth-service && ./mvnw test
```

### Test Coverage Highlights
1. **`CourseControllerTest`** (`course-service`):
   - `getAllCourses_ShouldReturnCourseList`: Verifies 200 OK and JSON array mapping.
   - `createCourse_ValidRequest_ShouldReturnCreated`: Verifies 201 CREATED envelope.
   - `deleteCourse_ExistingId_ShouldReturnOk`: Validates safe deletion.
2. **`EnrollmentServiceTest`** (`enrollment-service`):
   - `enrollStudent_WhenValidRequest_ShouldCreateEnrollment`: Verifies OpenFeign integration.
   - `enrollStudent_WhenAlreadyEnrolled_ThrowsException`: Enforces composite duplicate prevention (`uq_student_course`).
   - `enrollStudent_WhenCourseNotFound_ThrowsException`: Verifies 404 error envelope when invalid ID is supplied.
3. **`AuthServiceTest`** (`auth-service`):
   - `authenticateUser_ValidCredentials_ReturnsJwtToken`: Verifies BCrypt credential matching and token generation.

---

## 📂 Project Repository Structure

```
├── doc/                                 # Complete Technical & Academic Documentation
│   ├── figures/                         # Presentation-Style High-Resolution Diagrams
│   │   ├── fig3_1_architecture.png      # Distributed Microservices Topology
│   │   ├── fig3_2_inter_service_flow.png # Synchronous OpenFeign Sequence Flow
│   │   ├── fig3_3_er_diagram.png        # Relational ER Schema Model
│   │   └── fig3_4_jwt_security_flow.png # Stateless JWT Filter Pipeline
│   ├── CAPSTONE_PROJECT_REPORT.md       # High-Quality 20+ Page Academic Project Report
│   ├── SkillConnect_Capstone_Project_Report.docx # Pre-Formatted Word Project Document
│   ├── submission_report.md             # Deliverables & Technical Highlights Dossier
│   ├── screen_showcase.md               # Visual UI Layouts & Wireframe Flows
│   ├── test_cases_and_results.md        # Comprehensive Test Evidence & Results
│   ├── api_reference.md                 # REST API Contracts & Payload Samples
│   └── project_demonstration_guide.md   # Step-by-Step Evaluator Walkthrough Guide
├── database/                            # Production & Development DDL Scripts
│   ├── schema-mysql.sql                 # MySQL 8.0+ Enterprise DDL
│   ├── schema-postgres.sql              # PostgreSQL 15+ Enterprise DDL
│   ├── seed-data.sql                    # Initial Demo Dataset (Courses, Users, Enrollments)
│   └── README.md                        # Database Configuration & Profile Guide
├── backend/                             # Spring Boot Microservices
│   ├── auth-service/                    # Identity & JWT Provider (Port 8083)
│   ├── course-service/                  # Course Catalog CRUD Service (Port 8081)
│   └── enrollment-service/              # Student Enrollment & OpenFeign Service (Port 8082)
├── frontend/                            # React 18 Single Page Application
│   ├── src/                             # Modular React Components & Pages
│   │   ├── components/                  # Navbar, Footer, Modals, Cards, ProtectedRoute
│   │   ├── context/                     # AuthContext, NotificationContext
│   │   ├── pages/                       # Home, Courses, My Enrollments, Admin, Auth
│   │   └── services/                    # Axios API Clients & JWT Interceptors
│   └── package.json                     # Dependencies & Vite Configuration
├── tests/                               # API Verification Collections
│   ├── api-requests.http                # VS Code / IntelliJ HTTP Client Scripts
│   └── skillconnect_postman_collection.json # Complete Postman Collection (v2.1)
├── scripts/                             # Technical Report & Visual Generators
│   ├── render_presentation_diagrams.py  # Presentation Diagram Generator
│   └── generate_docx_report.py          # Academic DOCX Thesis Builder
├── .stitch/                             # Stitch MCP Design Tokens
│   └── DESIGN.md                        # Color Palette, Typography & UI Tokens
├── docker-compose.yml                   # Container Orchestration
├── run-all.ps1                          # PowerShell Multi-Service Runner
├── run-all.bat                          # Windows CMD Multi-Service Runner
└── README.md                            # Main Project Documentation
```

---

## 📄 Academic Project Report

For formal evaluation and submission, refer to:
- **Comprehensive Academic Report**: [doc/CAPSTONE_PROJECT_REPORT.md](doc/CAPSTONE_PROJECT_REPORT.md) *(Formatted for printing or conversion to 20+ page PDF)*
- **Formatted Microsoft Word Document**: [doc/SkillConnect_Capstone_Project_Report.docx](doc/SkillConnect_Capstone_Project_Report.docx) *(Includes Cover Page, Certificate, Declaration, Acknowledgements, Abstract, TOC, List of Figures, and 7 Detailed Chapters with embedded diagrams)*

---

## 👨‍💻 Developer & Authorship

- **Lead Developer / Author**: **Alok Kumar**
- **Teammates**: **Mayank Vats**, **Abhinav Prabhakar**, **Ashmit Sinha**
- **Specialization**: Full-Stack Enterprise Java Development (Spring Boot + React)
- **Host Curriculum**: Wipro Talent Transformation Capstone Evaluation
