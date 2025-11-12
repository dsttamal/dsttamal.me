@echo off
title Portfolio Development Server
echo.
echo ========================================
echo  Portfolio Development Server Launcher
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH
    echo.
    echo Please install Python from https://python.org
    echo Make sure to check "Add Python to PATH" during installation
    echo.
    pause
    exit /b 1
)

echo ✅ Python found
echo 🚀 Starting development server...
echo.

REM Run the Python server
python server.py

pause
