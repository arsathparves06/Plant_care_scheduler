@echo off
echo Stopping all Plant Care servers...

echo Killing Java processes (Backend)...
taskkill /f /im java.exe 2>nul

echo Killing Node processes (Frontend)...
taskkill /f /im node.exe 2>nul

echo Killing Maven processes...
taskkill /f /im mvn.cmd 2>nul

echo Stopping processes on port 8080 (Backend)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8080" ^| find "LISTENING"') do taskkill /f /pid %%a 2>nul

echo Stopping processes on port 3000 (Frontend)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do taskkill /f /pid %%a 2>nul

echo All servers stopped.
pause