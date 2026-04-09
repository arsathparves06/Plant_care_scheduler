@echo off
echo Starting Plant Care Scheduler in Debug Mode...
echo.

echo 1. Starting Backend...
cd backend
start "Backend Server" cmd /k "echo Backend starting... && mvn spring-boot:run"

echo 2. Waiting for backend to initialize...
timeout /t 15

echo 3. Starting Frontend...
cd ..\frontend
start "Frontend Server" cmd /k "echo Frontend starting... && npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Check the console windows for any errors.
echo Open your browser and check the Developer Console (F12) for debugging info.
pause