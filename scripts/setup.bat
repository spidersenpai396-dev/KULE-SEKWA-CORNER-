@echo off
echo ==========================================
echo   Kule Sekuwa Corner - Setup Script
echo ==========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed. Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

echo [1/5] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/5] Setting up environment file...
if not exist .env.local (
    copy .env.example .env.local
    echo Created .env.local from .env.example
    echo.
    echo IMPORTANT: Please edit .env.local with your database credentials and other settings
) else (
    echo .env.local already exists, skipping...
)

echo.
echo [3/5] Generating Prisma client...
call npx prisma generate
if %errorlevel% neq 0 (
    echo ERROR: Failed to generate Prisma client
    pause
    exit /b 1
)

echo.
echo [4/5] Setting up database...
echo Please ensure PostgreSQL is running and update DATABASE_URL in .env.local
echo.
set /p db_ready="Have you configured DATABASE_URL in .env.local? (y/n): "
if /i not "%db_ready%"=="y" (
    echo Please configure your database and run: npx prisma migrate dev --name init
    pause
    exit /b 0
)

echo Running database migrations...
call npx prisma migrate dev --name init
if %errorlevel% neq 0 (
    echo ERROR: Failed to run migrations
    pause
    exit /b 1
)

echo.
echo [5/5] Setup complete!
echo.
echo ==========================================
echo   Setup completed successfully!
echo ==========================================
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo Then open http://localhost:3000 in your browser
echo.
pause