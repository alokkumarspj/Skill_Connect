# ==============================================================================
# SkillConnect — Unified Startup Script (PowerShell)
# Developer: Alok Kumar (Wipro Capstone Project)
# ==============================================================================

Write-Host "============================================================================" -ForegroundColor Cyan
Write-Host "Starting SkillConnect Full-Stack Microservices & React Frontend" -ForegroundColor Yellow
Write-Host "Developer: Alok Kumar" -ForegroundColor Green
Write-Host "============================================================================" -ForegroundColor Cyan

$root = $PSScriptRoot

# Ensure JDK 17 is used if installed
$jdk17 = "C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot"
if (Test-Path "$jdk17\bin\java.exe") {
    $env:JAVA_HOME = $jdk17
    $env:PATH = "$jdk17\bin;$env:PATH"
}

# Locate Maven: Check system PATH or local wrapper
if (Get-Command mvn -ErrorAction SilentlyContinue) {
    $mvnCmd = "mvn"
} else {
    $mvnCmd = ".\mvnw.cmd"
}

Write-Host "Using Maven Executor: $mvnCmd" -ForegroundColor Gray

# 1. Course Service (8081)
Write-Host "`n[1/4] Starting Course Service on Port 8081..." -ForegroundColor White
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\backend\course-service'; Write-Host 'SkillConnect Course Service (8081)' -ForegroundColor Green; $mvnCmd spring-boot:run"

# 2. Enrollment Service (8082)
Write-Host "[2/4] Starting Enrollment Service on Port 8082..." -ForegroundColor White
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\backend\enrollment-service'; Write-Host 'SkillConnect Enrollment Service (8082)' -ForegroundColor Green; $mvnCmd spring-boot:run"

# 3. Auth Service (8083)
Write-Host "[3/4] Starting Auth Service on Port 8083..." -ForegroundColor White
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\backend\auth-service'; Write-Host 'SkillConnect Auth Service (8083)' -ForegroundColor Green; $mvnCmd spring-boot:run"

# 4. React Frontend (5173)
Write-Host "[4/4] Starting React Frontend on Port 5173..." -ForegroundColor White
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\frontend'; Write-Host 'SkillConnect React Frontend (5173)' -ForegroundColor Cyan; npm run dev"

Write-Host "`n============================================================================" -ForegroundColor Cyan
Write-Host "All services initiated in separate windows!" -ForegroundColor Green
Write-Host "• Frontend Portal:   http://localhost:5173" -ForegroundColor Cyan
Write-Host "• Course API:        http://localhost:8081/api/courses"
Write-Host "• Enrollment API:    http://localhost:8082/api/enrollments"
Write-Host "• Auth API:          http://localhost:8083/api/auth"
Write-Host "`nDemo Accounts (Pre-Seeded):" -ForegroundColor Yellow
Write-Host "• Student: alok.kumar@example.com / Password@123"
Write-Host "• Admin:   admin@skillconnect.com   / Password@123"
Write-Host "============================================================================" -ForegroundColor Cyan
