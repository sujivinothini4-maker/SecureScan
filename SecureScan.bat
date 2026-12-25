
@echo off
title SecureScan - Automatic Launcher
color 0A

cd /d "%~dp0"

echo ==========================================
echo       SECURESCAN PROJECT STARTUP
echo ==========================================

echo.
echo [1/5] Starting MySQL...
powershell -NoProfile -Command "if ((Get-Service MySQL80).Status -ne 'Running') { Start-Service MySQL80 }"

echo.
echo [2/5] Starting Docker Desktop...
start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"

echo Waiting for Docker...
:WAIT_DOCKER
docker info >nul 2>&1
if errorlevel 1 (
    timeout /t 5 /nobreak >nul
    goto WAIT_DOCKER
)

echo Docker is ready.

echo.
echo [3/5] Starting OWASP ZAP...
docker start zap

echo.
echo [4/5] Starting Juice Shop...
docker start juice-shop

echo.
echo [5/5] Starting Spring Boot...

powershell -NoProfile -Command "try { Invoke-WebRequest 'http://localhost:8080' -UseBasicParsing -TimeoutSec 3 | Out-Null; exit 0 } catch { exit 1 }"

if errorlevel 1 (
    start "SecureScan Spring Boot" cmd /k "cd /d ""%~dp0"" && call mvnw.cmd spring-boot:run"
)

echo.
echo Waiting for SecureScan website...

:WAIT_WEBSITE
powershell -NoProfile -Command "try { Invoke-WebRequest 'http://localhost:8080' -UseBasicParsing -TimeoutSec 3 | Out-Null; exit 0 } catch { exit 1 }"

if errorlevel 1 (
    timeout /t 3 /nobreak >nul
    goto WAIT_WEBSITE
)

echo.
echo ==========================================
echo       SECURESCAN IS READY!
echo ==========================================

start "" "http://localhost:8080"

pause
