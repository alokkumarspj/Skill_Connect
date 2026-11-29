@echo off
REM ==============================================================================
REM SkillConnect — Unified Startup Script (Windows Batch)
REM Developer: Alok Kumar (Wipro Capstone Project)
REM ==============================================================================

echo ============================================================================
echo Starting SkillConnect Full-Stack Microservices ^& React Frontend
echo Developer: Alok Kumar
echo ============================================================================

set "ROOT=%~dp0"
set "JDK17=C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot"
if exist "%JDK17%\bin\java.exe" (
    set "JAVA_HOME=%JDK17%"
    set "PATH=%JDK17%\bin;%PATH%"
)

where mvn >nul 2>&1
if %ERRORLEVEL%==0 (
    set "MVN_CMD=mvn"
) else (
    set "MVN_CMD=mvnw.cmd"
)

echo [1/4] Starting Course Service on Port 8081...
start "SkillConnect - Course Service (8081)" cmd /k "cd /d %ROOT%backend\course-service && call %MVN_CMD% spring-boot:run"

echo [2/4] Starting Enrollment Service on Port 8082...
start "SkillConnect - Enrollment Service (8082)" cmd /k "cd /d %ROOT%backend\enrollment-service && call %MVN_CMD% spring-boot:run"

echo [3/4] Starting Auth Service on Port 8083...
start "SkillConnect - Auth Service (8083)" cmd /k "cd /d %ROOT%backend\auth-service && call %MVN_CMD% spring-boot:run"

echo [4/4] Starting React Frontend on Port 5173...
start "SkillConnect - React Frontend (5173)" cmd /k "cd /d %ROOT%frontend && npm run dev"

echo ============================================================================
echo All services launched! Check each open console window for logs.
echo - Frontend:   http://localhost:5173
echo - Course API: http://localhost:8081/api/courses
echo ============================================================================
pause
