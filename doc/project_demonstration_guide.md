# SkillConnect — Project Demonstration & Evaluator Walkthrough Guide

**Developer**: Alok Kumar  
**Client / Context**: Wipro Capstone Project  
**Document Version**: 1.0.0  
**Target Audience**: Technical Evaluators, Mentors, Project Reviewers  

---

## 1. Quick Launch Summary

To start all services locally, execute the startup script from the root directory:

```powershell
# Windows PowerShell
.\run-all.ps1

# Or Windows Command Prompt
run-all.bat
```

This launches:
- **Course Service** on `http://localhost:8081`
- **Enrollment Service** on `http://localhost:8082`
- **Auth Service** on `http://localhost:8083`
- **React Frontend** on `http://localhost:5173`

> Embedded H2 databases are pre-populated with realistic courses and accounts out-of-the-box. No external database installation is required for immediate evaluation.

---

## 2. Evaluation Walkthrough 1: Student Flow

This flow validates the **Student Persona** per Section 12 of the Wipro specification:
`Register/Login → View Courses → Search Course → View Details → Enroll → View My Enrollments`

### Step 1: Login as Student
1. Open `http://localhost:5173` and click **"Sign In"** in the top navigation.
2. Click the one-click **"Student Demo"** button (fills `alok.kumar@example.com` / `Password@123`).
3. Click **"Sign In"**.
   - *Verification*: A green success toast appears: *"Welcome back, Alok Kumar!"*.
   - *Verification*: Top-right header displays user avatar with `Alok Kumar` and `STUDENT` tag.

### Step 2: Browse & Search Catalog
1. Click **"Explore Courses"** in the navigation bar.
2. Type `"Spring"` into the search bar.
   - *Verification*: Real-time instant filtering isolates `"Full Stack Java Development with Spring Boot"`.
3. Click category pill **"Cloud Computing"**.
   - *Verification*: Displays cloud tracks (AWS, Docker).

### Step 3: Deep-Dive Course Details
1. Click **"Details"** on any course card (e.g. *Modern React & Frontend Engineering*).
2. *Verification*: The Course Details Modal opens with:
   - Full syllabus objectives
   - Trainer credentials and duration
   - Tuition fee in INR
   - Dynamic action button (**"Enroll Now"** vs **"Already Enrolled"**).

### Step 4: Self-Enrollment
1. Click **"Enroll Now"**.
2. *Verification*:
   - Inter-service Feign call verifies course existence.
   - Database creates enrollment record (`status: ENROLLED`).
   - Success toast appears: *"Successfully enrolled in [Course Name]!"*.
   - The button dynamically transitions to a disabled green badge: *"Already Enrolled"*.

### Step 5: View "My Enrollments" Dashboard
1. Click **"My Enrollments"** in the navigation bar.
2. *Verification*:
   - Displays all subscribed courses with active status badges.
   - Shows enrollment timestamp and lead instructor.
   - Features an **"Unenroll"** button allowing the student to cancel registration.

---

## 3. Evaluation Walkthrough 2: Administrator Flow

This flow validates the **Administrator Persona** per Section 12 of the Wipro specification:
`Login → Admin Dashboard → Add Course → Update Course → Delete Course → View Courses`

### Step 1: Login as Admin
1. Go to `http://localhost:5173/login`.
2. Click the one-click **"Admin Demo"** button (fills `admin@skillconnect.com` / `Password@123`).
3. Click **"Sign In"**.
   - *Verification*: User is redirected to `http://localhost:5173/admin`.
   - *Verification*: Navigation shows **"Admin Console"** link with a purple shield badge.

### Step 2: Add New Course
1. Click **"+ Add New Course"** in the top-right of the Admin Console.
2. Fill in course details:
   - **Title**: `Production Kubernetes & Helm GitOps`
   - **Category**: `DevOps`
   - **Trainer**: `Karthik Raman`
   - **Duration**: `6 Weeks`
   - **Fee**: `5999.00`
   - **Description**: `Deploy production clusters with GitOps ArgoCD workflows.`
3. Click **"Create Course"**.
   - *Verification*: Success toast: *"Created new course 'Production Kubernetes & Helm GitOps'"*.
   - *Verification*: New course immediately appears in the management table and student catalog.

### Step 3: Update Existing Course
1. Click the **Pencil (Edit)** icon on any course row.
2. Modify the tuition fee or title (e.g. update fee to `4499.00`).
3. Click **"Save Changes"**.
   - *Verification*: Table updates immediately with new data and a success toast confirms the modification.

### Step 4: Delete Course with Safety Guard
1. Click the **Trash (Delete)** icon on a test course row.
2. *Verification*: A modal prompt appears asking for confirmation to prevent accidental loss.
3. Click **"Confirm Delete"**.
   - *Verification*: Course is safely removed from the catalog and a toast confirms deletion.

---

## 4. Evaluation Walkthrough 3: Negative & Security Testing

| Test Scenario | Steps to Reproduce | Expected Result |
| :--- | :--- | :--- |
| **Invalid Password** | At login screen, enter `admin@skillconnect.com` with password `WrongPass`. | `401 Unauthorized` with red toast: *"Invalid email or password credentials provided"*. |
| **Duplicate Enrollment** | Attempt to enroll twice in the same course via API. | `409 Conflict` with error: *"Student is already registered for this course"*. |
| **Missing Form Fields** | Submit "Add Course" modal with empty title and negative fee. | Client highlights invalid inputs and blocks submission (`400 Bad Request`). |
| **Unauthorized Admin Access** | While logged in as a student, navigate directly to `http://localhost:5173/admin`. | `ProtectedRoute` redirects student to `/courses`, blocking admin console. |
