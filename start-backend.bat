@echo off
echo.
echo ========================================
echo    🌱 PlantCare Pro Backend Server
echo ========================================
echo.
echo Starting Spring Boot application...
echo Backend will be available at: http://localhost:8080
echo H2 Console available at: http://localhost:8080/h2-console
echo.
cd backend
mvn clean spring-boot:run
pause