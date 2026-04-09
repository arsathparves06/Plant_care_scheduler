@echo off
echo Testing Plant Care Backend...
echo.

echo Starting backend...
cd backend
start "Backend" cmd /k "mvn spring-boot:run"

echo Waiting for backend to start...
timeout /t 10

echo.
echo Testing authentication...
curl -X POST http://localhost:8080/api/auth/signin ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"user\",\"password\":\"password\"}"

echo.
echo.
echo Backend test completed. Check the output above for any errors.
pause