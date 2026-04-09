@echo off
echo.
echo ==========================================
echo    🌱 PlantCare Pro - Full Stack Startup
echo ==========================================
echo.
echo This will start both backend and frontend servers
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo H2 Console: http://localhost:8080/h2-console
echo.
echo Press any key to continue or Ctrl+C to cancel...
pause >nul

echo.
echo 🚀 Starting Backend Server...
start "PlantCare Backend" cmd /k "cd backend && mvn clean spring-boot:run"

echo.
echo ⏳ Waiting for backend to initialize...
timeout /t 10 /nobreak >nul

echo.
echo 🎨 Starting Frontend Server...
start "PlantCare Frontend" cmd /k "cd frontend && npm install && npm start"

echo.
echo ✅ Both servers are starting up!
echo.
echo 📖 Quick Start Guide:
echo 1. Wait for both servers to fully load
echo 2. Open http://localhost:3000 in your browser
echo 3. Login with: username=user, password=password
echo 4. Start managing your plants! 🌿
echo.
echo Press any key to exit this window...
pause >nul