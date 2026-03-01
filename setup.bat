@echo off
echo ========================================
echo AI Content Detector - Setup Script
echo ========================================
echo.

echo Step 1: Installing Python dependencies...
cd backend
py -3.12 -m pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo Dependencies installed successfully!
echo.

echo Step 2: Setting up environment file...
if not exist .env (
    copy .env.example .env
    echo .env file created from template
    echo.
    echo IMPORTANT: Please edit backend\.env and add your Gemini API key!
    echo Get your API key from: https://makersuite.google.com/app/apikey
    echo.
) else (
    echo .env file already exists
    echo.
)

cd ..

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit backend\.env and add your GEMINI_API_KEY
echo 2. Run start-backend.bat to start the server
echo 3. Open frontend\index.html in your browser
echo.
pause
