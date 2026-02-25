@echo off
REM ============================================================
REM Double-click this file on Windows to start the Word Cloud app
REM ============================================================

cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo   Node.js is not installed!
    echo.
    echo   Please download and install it from:
    echo   https://nodejs.org/
    echo.
    echo   Choose the LTS version, install it, then double-click this file again.
    echo.
    pause
    exit /b 1
)

echo.
echo   Starting Word Cloud App...
echo.

if not exist "node_modules" (
    echo   Installing dependencies (first time only^)...
    call npm install
    echo.
)

call npm start
pause
