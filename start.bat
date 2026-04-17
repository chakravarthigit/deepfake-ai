@echo off
chcp 65001 >nul
echo.
echo ================================================================
echo    AI DEEPFAKE DETECTION SYSTEM - STARTUP
echo ================================================================
echo.

echo [1/3] Checking Python...
python --version
if errorlevel 1 (
    echo ERROR: Python not found. Please install Python 3.10+
    pause
    exit /b 1
)

echo.
echo [2/3] Starting Backend Server (FastAPI)...
echo    - API will be available at: http://localhost:8000
echo    - API Docs at: http://localhost:8000/docs
echo.
start "Deepfake API Server" cmd /k "cd /d %~dp0backend && call venv\Scripts\activate.bat && python run.py"

echo.
echo [3/3] Starting Frontend (React)...
echo    - Frontend will be available at: http://localhost:3000
echo.
cd /d %~dp0frontend
call npm start

pause
