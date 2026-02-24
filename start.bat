@echo off
REM Quick Start Script for Todo Application on Windows

echo.
echo ==========================================
echo   Todo Application - Quick Start
echo ==========================================
echo.

REM Check if Java is installed
java -version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Java is not installed or not in PATH
    echo Please install Java 17 or higher and add it to PATH
    pause
    exit /b 1
)

REM Check if Maven is installed
mvn -version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Maven is not installed or not in PATH
    echo Please install Maven and add it to PATH
    pause
    exit /b 1
)

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js 16+ and add it to PATH
    pause
    exit /b 1
)

echo [OK] All prerequisites found
echo.

REM Start Backend
echo Starting Backend...
start cmd /k "cd backend && mvn clean install && mvn spring-boot:run"

REM Wait for backend to start
timeout /t 5 /nobreak

REM Start Frontend
echo Starting Frontend...
start cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ==========================================
echo   Applications Starting...
echo ==========================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Press any key to close this window...
pause >nul
