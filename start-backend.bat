@echo off
echo ========================================
echo Starting AI Content Detector Backend
echo ========================================
echo.

cd backend

if not exist .env (
    echo ERROR: .env file not found!
    echo Please run setup.bat first and configure your API key.
    pause
    exit /b 1
)

echo Starting Flask server...
echo Backend will be available at: http://localhost:5000
echo Press Ctrl+C to stop the server
echo.

py -3.12 app.py

pause
