# SkillConnect — Database Setup & Execution Guide

**Developer**: Alok Kumar  
**Client / Context**: Wipro Capstone Project  
**Target Relational Database**: MySQL 8.0+ / PostgreSQL 15+ / H2 In-Memory

---

## 1. Overview of Database Scripts

| Script File | Target RDBMS | Description |
| :--- | :--- | :--- |
| **`schema-mysql.sql`** | MySQL 8.0+ | Creates `skillconnect_db` database, tables (`users`, `courses`, `enrollments`), indexes, and relational constraints. |
| **`schema-postgres.sql`** | PostgreSQL 15+ | Creates schema with generated identity columns, foreign keys, and indexes. |
| **`seed-data.sql`** | MySQL & Compatible | Seeds administrator, students, 6 course offerings across categories, and sample enrollments. |

---

## 2. Setting Up with MySQL

### Option A: Using the MySQL Command-Line Client
Open your terminal or command prompt and execute:

```bash
# 1. Connect and run schema creation
mysql -u root -p < database/schema-mysql.sql

# 2. Populate sample data
mysql -u root -p skillconnect_db < database/seed-data.sql
```

### Option B: Using MySQL Workbench
1. Open **MySQL Workbench** and connect to your local MySQL instance.
2. Go to **File -> Open SQL Script...** and select `database/schema-mysql.sql`.
3. Click the **Execute (Lightning icon)** to create the schema and tables.
4. Next, open `database/seed-data.sql` and execute to insert the initial data.
5. In the Schemas tab on the left, right-click and choose **Refresh All** to verify `users`, `courses`, and `enrollments`.

### Option C: Using Docker (One-Command Database)
If you prefer running MySQL in a Docker container without local software installation:

```bash
docker run --name skillconnect-mysql -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=skillconnect_db -p 3306:3306 -d mysql:8.0
```

---

## 3. Pre-Seeded Accounts for Testing

| Persona | Name | Email | Password | Role |
| :--- | :--- | :--- | :--- | :--- |
| **Administrator** | System Administrator | `admin@skillconnect.com` | `Password@123` | `ROLE_ADMIN` |
| **Student (Author)** | Alok Kumar | `alok.kumar@example.com` | `Password@123` | `ROLE_STUDENT` |
| **Student** | Priya Patel | `priya.patel@example.com` | `Password@123` | `ROLE_STUDENT` |
| **Student** | Rohit Sharma | `rohit.sharma@example.com` | `Password@123` | `ROLE_STUDENT` |

> *Note: All passwords are pre-hashed with BCrypt (`10` salt rounds).*

---

## 4. Verification Queries

Once executed, verify the data with the following quick checks:

```sql
USE skillconnect_db;

-- 1. Verify registered users
SELECT id, name, email, role, created_at FROM users;

-- 2. Verify course catalog
SELECT id, title, category, trainer, fee FROM courses;

-- 3. Verify student enrollments joined with course details
SELECT 
    e.id AS enrollment_id,
    u.name AS student_name,
    c.title AS course_title,
    e.status,
    e.enrollment_date
FROM enrollments e
JOIN users u ON e.student_id = u.id
JOIN courses c ON e.course_id = c.id;
```
