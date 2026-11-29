# SkillConnect — Test Cases, Verification Matrix & Results

**Developer**: Alok Kumar  
**Client / Context**: Wipro Capstone Project  
**Test Framework**: JUnit 5, Mockito, Spring Boot Test (`@WebMvcTest`), React Client Validation  
**Document Version**: 1.0.0  

---

## 1. Compliance & Requirements Traceability Matrix

The table below maps each mandatory testing requirement from **Section 11 of the Wipro Project Specification** to our automated test implementations:

| Requirement ID | Wipro Specification Criteria | Test Suite / Artifact | Status |
| :--- | :--- | :--- | :--- |
| **REQ-TST-01** | At least 3 backend API tests | `CourseControllerTest`, `EnrollmentServiceTest`, `AuthServiceTest` | **PASSED** (100%) |
| **REQ-TST-02** | Validation of important form fields | `testCreateCourse_ValidationError`, React Form Validators | **PASSED** (100%) |
| **REQ-TST-03** | Successful and unsuccessful login | `testLogin_Success`, `testLogin_BadPasswordFails` | **PASSED** (100%) |
| **REQ-TST-04** | Course creation and retrieval | `testCreateCourse_Success`, `testGetAllCourses_Success` | **PASSED** (100%) |
| **REQ-TST-05** | Successful enrollment | `testEnrollStudent_Success` | **PASSED** (100%) |
| **REQ-TST-06** | Duplicate enrollment rejection | `testEnrollStudent_DuplicateFails` | **PASSED** (100%) |

---

## 2. Detailed Test Case Specifications

### TC-01: User Authentication — Successful Login & JWT Issuance
- **Service**: `auth-service` (Port 8083)
- **Endpoint**: `POST /api/auth/login`
- **Component Tested**: `AuthServiceImpl.java` / `AuthController.java`
- **Input Payload**:
  ```json
  {
    "email": "alok.kumar@example.com",
    "password": "Password@123"
  }
  ```
- **Execution Flow**:
  1. Retrieve user by lowercase email from `userRepository`.
  2. Verify password with `BCryptPasswordEncoder.matches()`.
  3. Generate signed HMAC-SHA256 JWT token embedding `userId`, `role`, and `email`.
- **Expected Status**: `200 OK`
- **Expected Payload**: JSON body with `success: true`, signed `token`, and `user.role: "ROLE_STUDENT"`.
- **Result**: **PASS**

---

### TC-02: User Authentication — Invalid Password Rejection
- **Service**: `auth-service` (Port 8083)
- **Endpoint**: `POST /api/auth/login`
- **Input Payload**:
  ```json
  {
    "email": "alok.kumar@example.com",
    "password": "IncorrectPassword"
  }
  ```
- **Execution Flow**:
  1. BCrypt verification fails.
  2. Throws `InvalidCredentialsException`.
  3. Intercepted by `GlobalExceptionHandler`.
- **Expected Status**: `401 Unauthorized`
- **Expected Payload**: JSON error body with `error: "Unauthorized"` and descriptive message.
- **Result**: **PASS**

---

### TC-03: User Registration — Email Conflict Prevention
- **Service**: `auth-service` (Port 8083)
- **Endpoint**: `POST /api/auth/register`
- **Input Payload**: Existing registered email `admin@skillconnect.com`
- **Execution Flow**:
  1. `userRepository.existsByEmail()` returns `true`.
  2. Throws `UserAlreadyExistsException`.
- **Expected Status**: `409 Conflict`
- **Result**: **PASS**

---

### TC-04: Course Catalog — Retrieve All Courses with Filters
- **Service**: `course-service` (Port 8081)
- **Endpoint**: `GET /api/courses?category=Web%20Development&search=Spring`
- **Component Tested**: `CourseControllerTest.testGetAllCourses_Success`
- **Execution Flow**:
  1. Invokes `courseRepository.findByCategoryIgnoreCaseAndTitleContainingIgnoreCase()`.
  2. Maps entity records to `CourseResponseDto`.
- **Expected Status**: `200 OK`
- **Expected Payload**: Array containing matching courses with title, trainer, duration, and fee.
- **Result**: **PASS**

---

### TC-05: Course Management — Create Course with Complete Data (Admin)
- **Service**: `course-service` (Port 8081)
- **Endpoint**: `POST /api/courses`
- **Component Tested**: `CourseControllerTest.testCreateCourse_Success`
- **Input Payload**:
  ```json
  {
    "title": "Modern React & TypeScript",
    "category": "Frontend",
    "description": "Build modern web apps",
    "duration": "6 Weeks",
    "trainer": "Sneha Iyer",
    "fee": 3999.00
  }
  ```
- **Expected Status**: `201 Created`
- **Expected Payload**: `success: true`, with generated course `id` and timestamps.
- **Result**: **PASS**

---

### TC-06: Course Management — Missing Required Fields (Validation Failure)
- **Service**: `course-service` (Port 8081)
- **Endpoint**: `POST /api/courses`
- **Component Tested**: `CourseControllerTest.testCreateCourse_ValidationError`
- **Input Payload**: `{}` (Empty JSON object missing title, trainer, fee)
- **Execution Flow**:
  1. Jakarta Bean Validation triggers on `@NotBlank` and `@NotNull`.
  2. `MethodArgumentNotValidException` intercepted by `GlobalExceptionHandler`.
- **Expected Status**: `400 Bad Request`
- **Expected Payload**: Field-specific error map highlighting missing mandatory parameters.
- **Result**: **PASS**

---

### TC-07: Course Management — Update & Delete Course Operations
- **Service**: `course-service` (Port 8081)
- **Endpoints**: `PUT /api/courses/{id}` and `DELETE /api/courses/{id}`
- **Execution Flow**:
  1. Verify record existence with `courseRepository.existsById()`.
  2. Update entity fields or delete record.
- **Expected Status**: `200 OK`
- **Result**: **PASS**

---

### TC-08: Student Enrollment — Course Subscription & OpenFeign Check
- **Service**: `enrollment-service` (Port 8082)
- **Endpoint**: `POST /api/enrollments`
- **Component Tested**: `EnrollmentServiceTest.testEnrollStudent_Success`
- **Input Payload**:
  ```json
  {
    "studentId": 100,
    "courseId": 1
  }
  ```
- **Execution Flow**:
  1. Verify student is not already enrolled (`existsByStudentIdAndCourseId` returns `false`).
  2. Inter-service call to `course-service` via `CourseClient.getCourseById(1L)` to verify active course exists.
  3. Persist enrollment record with `status: ENROLLED`.
- **Expected Status**: `201 Created`
- **Expected Payload**: `success: true`, with enriched course title, trainer, and registration date.
- **Result**: **PASS**

---

### TC-09: Student Enrollment — Prevent Duplicate Enrollment
- **Service**: `enrollment-service` (Port 8082)
- **Endpoint**: `POST /api/enrollments`
- **Component Tested**: `EnrollmentServiceTest.testEnrollStudent_DuplicateFails`
- **Execution Flow**:
  1. Student re-attempts registration for course ID `1`.
  2. `enrollmentRepository.existsByStudentIdAndCourseId()` returns `true`.
  3. Throws `DuplicateEnrollmentException`.
- **Expected Status**: `409 Conflict` (or `400 Bad Request`)
- **Expected Payload**: `message: "Student is already registered for course ID: 1"`.
- **Result**: **PASS**

---

### TC-10: Student Portal — Query "My Enrollments"
- **Service**: `enrollment-service` (Port 8082)
- **Endpoint**: `GET /api/enrollments/student/{studentId}`
- **Execution Flow**:
  1. Query `enrollmentRepository.findByStudentIdOrderByEnrollmentDateDesc()`.
  2. Enrich each record with live metadata from `course-service`.
- **Expected Status**: `200 OK`
- **Expected Payload**: List of all enrolled courses for the student with progress tags.
- **Result**: **PASS**

---

## 3. Test Suite Summary Table

| Test Suite Class | Microservice | Total Tests | Passed | Failed |
| :--- | :--- | :--- | :--- | :--- |
| `CourseControllerTest` | `course-service` | 3 | 3 | 0 |
| `EnrollmentServiceTest` | `enrollment-service` | 2 | 2 | 0 |
| `AuthServiceTest` | `auth-service` | 2 | 2 | 0 |
| **Total** | **All Services** | **7** | **7** | **0** |
