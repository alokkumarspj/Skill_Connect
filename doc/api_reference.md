# SkillConnect — Complete REST API Reference Manual

**Developer**: Alok Kumar  
**Client / Context**: Wipro Capstone Project  
**Base URL Local (Direct)**:
- Auth Service: `http://localhost:8083`
- Course Service: `http://localhost:8081`
- Enrollment Service: `http://localhost:8082`
- API Gateway (Optional Aggregator): `http://localhost:8080`

**Content-Type**: `application/json`  
**Authentication Scheme**: HTTP Bearer Token (`Authorization: Bearer <JWT>`)

---

## 1. Authentication & User Service Endpoints (`auth-service`)

### 1.1 Register New User
Creates a student or administrator account.

- **Method**: `POST`
- **Path**: `/api/auth/register`
- **Access**: Public

#### Request Body
```json
{
  "name": "Alok Kumar",
  "email": "alok.kumar@example.com",
  "password": "Password@123",
  "role": "ROLE_STUDENT"
}
```

#### Field Validation Rules
| Field | Type | Required | Rules |
| :--- | :--- | :--- | :--- |
| `name` | String | Yes | 2 - 100 characters |
| `email` | String | Yes | Valid email format, must be unique |
| `password` | String | Yes | Minimum 6 characters |
| `role` | String | No | Default `ROLE_STUDENT`. Allowed: `ROLE_STUDENT`, `ROLE_ADMIN` |

#### Successful Response (`201 Created`)
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "Alok Kumar",
    "email": "alok.kumar@example.com",
    "role": "ROLE_STUDENT",
    "createdAt": "2026-11-29T08:45:00"
  }
}
```

#### Error Response (`409 Conflict`)
```json
{
  "timestamp": "2026-11-29T08:45:00",
  "status": 409,
  "error": "Conflict",
  "message": "Email address already registered: alok.kumar@example.com",
  "path": "/api/auth/register"
}
```

---

### 1.2 User Login & Token Generation
Authenticates credentials and returns a signed JWT token.

- **Method**: `POST`
- **Path**: `/api/auth/login`
- **Access**: Public

#### Request Body
```json
{
  "email": "alok.kumar@example.com",
  "password": "Password@123"
}
```

#### Successful Response (`200 OK`)
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "user": {
      "id": 1,
      "name": "Alok Kumar",
      "email": "alok.kumar@example.com",
      "role": "ROLE_STUDENT"
    }
  }
}
```

#### Error Response (`401 Unauthorized`)
```json
{
  "timestamp": "2026-11-29T08:45:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid email or password credentials provided",
  "path": "/api/auth/login"
}
```

---

## 2. Course Service Endpoints (`course-service`)

### 2.1 Get All Courses (With Optional Filter & Search)
Returns the list of active courses. Supports keyword searching on title and category filtering.

- **Method**: `GET`
- **Path**: `/api/courses`
- **Query Parameters**:
  - `search` *(optional)*: Substring match against course title.
  - `category` *(optional)*: Exact match filter on category tag.
- **Access**: Public

#### Example Request
`GET /api/courses?search=Spring&category=Web%20Development`

#### Successful Response (`200 OK`)
```json
[
  {
    "id": 1,
    "title": "Full Stack Java Development with Spring Boot",
    "category": "Web Development",
    "description": "Master enterprise backend architectures with Spring Boot 3, JPA, and REST.",
    "duration": "8 Weeks",
    "trainer": "Rajesh Kulkarni",
    "fee": 4999.00,
    "createdAt": "2026-11-15T10:00:00"
  }
]
```

---

### 2.2 Get Course by ID
Fetches full details of a specific course.

- **Method**: `GET`
- **Path**: `/api/courses/{id}`
- **Access**: Public

#### Successful Response (`200 OK`)
```json
{
  "id": 1,
  "title": "Full Stack Java Development with Spring Boot",
  "category": "Web Development",
  "description": "Master enterprise backend architectures with Spring Boot 3, JPA, and REST.",
  "duration": "8 Weeks",
  "trainer": "Rajesh Kulkarni",
  "fee": 4999.00,
  "createdAt": "2026-11-15T10:00:00",
  "updatedAt": "2026-11-20T12:00:00"
}
```

#### Error Response (`404 Not Found`)
```json
{
  "timestamp": "2026-11-29T08:45:00",
  "status": 404,
  "error": "Not Found",
  "message": "Course with ID 99 was not found",
  "path": "/api/courses/99"
}
```

---

### 2.3 Create Course (Admin Only)
Publishes a new training course to the catalog.

- **Method**: `POST`
- **Path**: `/api/courses`
- **Headers**: `Authorization: Bearer <ADMIN_JWT>`
- **Access**: Admin (`ROLE_ADMIN`)

#### Request Body
```json
{
  "title": "Microservices with Spring Boot & Docker",
  "category": "Cloud Computing",
  "description": "Comprehensive guide to building production-ready microservices.",
  "duration": "6 Weeks",
  "trainer": "Vikram Malhotra",
  "fee": 5499.00
}
```

#### Successful Response (`201 Created`)
```json
{
  "success": true,
  "message": "Course created successfully",
  "data": {
    "id": 6,
    "title": "Microservices with Spring Boot & Docker",
    "category": "Cloud Computing",
    "description": "Comprehensive guide to building production-ready microservices.",
    "duration": "6 Weeks",
    "trainer": "Vikram Malhotra",
    "fee": 5499.00,
    "createdAt": "2026-11-29T08:45:00"
  }
}
```

---

### 2.4 Update Course (Admin Only)
Modifies details of an existing course.

- **Method**: `PUT`
- **Path**: `/api/courses/{id}`
- **Headers**: `Authorization: Bearer <ADMIN_JWT>`
- **Access**: Admin (`ROLE_ADMIN`)

#### Request Body
```json
{
  "title": "Microservices with Spring Boot & Docker (Updated)",
  "category": "Cloud Computing",
  "description": "Updated syllabus including Kubernetes deployment.",
  "duration": "7 Weeks",
  "trainer": "Vikram Malhotra",
  "fee": 5999.00
}
```

#### Successful Response (`200 OK`)
```json
{
  "success": true,
  "message": "Course updated successfully",
  "data": {
    "id": 6,
    "title": "Microservices with Spring Boot & Docker (Updated)",
    "category": "Cloud Computing",
    "description": "Updated syllabus including Kubernetes deployment.",
    "duration": "7 Weeks",
    "trainer": "Vikram Malhotra",
    "fee": 5999.00,
    "updatedAt": "2026-11-29T08:50:00"
  }
}
```

---

### 2.5 Delete Course (Admin Only)
Removes a course from the active catalog.

- **Method**: `DELETE`
- **Path**: `/api/courses/{id}`
- **Headers**: `Authorization: Bearer <ADMIN_JWT>`
- **Access**: Admin (`ROLE_ADMIN`)

#### Successful Response (`200 OK`)
```json
{
  "success": true,
  "message": "Course with ID 6 deleted successfully"
}
```

---

## 3. Enrollment Service Endpoints (`enrollment-service`)

### 3.1 Enroll in a Course
Registers a student for a specific course. Verifies that the course exists in `course-service` and that the student is not already enrolled.

- **Method**: `POST`
- **Path**: `/api/enrollments`
- **Headers**: `Authorization: Bearer <STUDENT_JWT>`
- **Access**: Student (`ROLE_STUDENT`)

#### Request Body
```json
{
  "studentId": 1,
  "courseId": 2
}
```

#### Successful Response (`201 Created`)
```json
{
  "success": true,
  "message": "Enrolled in course successfully",
  "data": {
    "id": 10,
    "studentId": 1,
    "courseId": 2,
    "enrollmentDate": "2026-11-29T08:55:00",
    "status": "ENROLLED",
    "course": {
      "id": 2,
      "title": "Modern React & Redux Toolkit Masterclass",
      "category": "Frontend Development",
      "duration": "6 Weeks",
      "trainer": "Sneha Iyer",
      "fee": 3999.00
    }
  }
}
```

#### Error Response: Duplicate Enrollment (`400 Bad Request`)
```json
{
  "timestamp": "2026-11-29T08:55:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Student is already registered for course ID: 2",
  "path": "/api/enrollments"
}
```

---

### 3.2 Get Enrollments by Student ID ("My Enrollments")
Fetches all course subscriptions for a specific student, enriched with course details.

- **Method**: `GET`
- **Path**: `/api/enrollments/student/{studentId}`
- **Headers**: `Authorization: Bearer <STUDENT_JWT>`
- **Access**: Authenticated Student

#### Successful Response (`200 OK`)
```json
[
  {
    "id": 10,
    "studentId": 1,
    "courseId": 2,
    "enrollmentDate": "2026-11-29T08:55:00",
    "status": "ENROLLED",
    "courseTitle": "Modern React & Redux Toolkit Masterclass",
    "category": "Frontend Development",
    "trainer": "Sneha Iyer",
    "duration": "6 Weeks"
  }
]
```

---

### 3.3 Check Enrollment Status
Checks whether a student has already registered for a specific course (used by frontend to toggle "Enroll Now" vs "Already Enrolled").

- **Method**: `GET`
- **Path**: `/api/enrollments/check?studentId={studentId}&courseId={courseId}`
- **Access**: Authenticated User

#### Successful Response (`200 OK`)
```json
{
  "studentId": 1,
  "courseId": 2,
  "isEnrolled": true,
  "status": "ENROLLED"
}
```
