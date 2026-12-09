@echo off
cd /d "%~dp0"
for /f "tokens=2" %%P in ('netstat -ano ^| findstr ":8000" ^| findstr "LISTENING"') do taskkill /PID %%P /T /F >nul 2>nul
echo NETWORK LAB stopped.
