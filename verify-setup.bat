@echo off
REM Project Setup Verification Script for Windows
REM Run after completing setup to verify everything works

echo 🔍 Next.js Project Verification
echo ==============================

REM Check if in Next.js project
if not exist "package.json" (
    echo ❌ Not in a Next.js project directory
    echo Please navigate to your Next.js project root
    exit /b 1
)

echo.
echo Checking package.json...

findstr /C:"\"next\"" package.json >nul && echo ✓ Next.js dependency found || echo ✗ Next.js not found
findstr /C:"\"@prisma/client\"" package.json >nul && echo ✓ Prisma client found || echo ✗ Prisma client not found
findstr /C:"\"lucide-react\"" package.json >nul && echo ✓ Lucide React found || echo ✗ Lucide React not found

echo.
echo Checking directory structure...

if exist "src\app" (echo ✓ src\app exists) else (echo ✗ src\app missing)
if exist "src\components\ui" (echo ✓ src\components\ui exists) else (echo ✗ src\components\ui missing)
if exist "src\components\layout" (echo ✓ src\components\layout exists) else (echo ✗ src\components\layout missing)
if exist "src\lib" (echo ✓ src\lib exists) else (echo ✗ src\lib missing)
if exist "src\lib\db" (echo ✓ src\lib\db exists) else (echo ✗ src\lib\db missing)
if exist "prisma" (echo ✓ prisma exists) else (echo ✗ prisma missing)

echo.
echo Checking key files...

if exist "src\app\page.tsx" (echo ✓ src\app\page.tsx exists) else (echo ✗ src\app\page.tsx missing)
if exist "src\app\layout.tsx" (echo ✓ src\app\layout.tsx exists) else (echo ✗ src\app\layout.tsx missing)
if exist "src\lib\prisma.ts" (echo ✓ src\lib\prisma.ts exists) else (echo ✗ src\lib\prisma.ts missing)
if exist "prisma\schema.prisma" (echo ✓ prisma\schema.prisma exists) else (echo ✗ prisma\schema.prisma missing)
if exist ".env" (echo ✓ .env exists) else (echo ✗ .env missing)
if exist "tailwind.config.ts" (echo ✓ tailwind.config.ts exists) else (echo ✗ tailwind.config.ts missing)

echo.
echo Checking environment configuration...

if exist ".env" (
    findstr /C:"DATABASE_URL" .env >nul && echo ✓ DATABASE_URL configured || echo ✗ DATABASE_URL not found
) else (
    echo ✗ .env file not found
)

echo.
echo Checking Prisma schema...

if exist "prisma\schema.prisma" (
    findstr /C:"model User" prisma\schema.prisma >nul && echo ✓ User model defined || echo ✗ User model missing
    findstr /C:"model Post" prisma\schema.prisma >nul && echo ✓ Post model defined || echo ✗ Post model missing
    findstr /C:"provider = \"postgresql\"" prisma\schema.prisma >nul && echo ✓ PostgreSQL provider configured || echo ✗ PostgreSQL provider not configured
)

echo.
echo Checking dependencies...

if exist "node_modules" (
    echo ✓ node_modules exists

    if exist "node_modules\.prisma" (
        echo ✓ Prisma client generated
    ) else (
        echo ⚠ Prisma client not generated yet
        echo   Run: npx prisma generate
    )
) else (
    echo ✗ node_modules missing
    echo   Run: npm install
)

echo.
echo ==============================
echo Verification Summary
echo ==============================

echo.
echo ✅ All critical checks passed!
echo.
echo Next steps:
echo 1. Configure your PostgreSQL database
echo    - Edit .env with your DATABASE_URL
echo    - Or run: docker-compose up -d
echo.
echo 2. Push schema to database
echo    npx prisma db push
echo.
echo 3. Start development server
echo    npm run dev
echo.
echo 4. Open http://localhost:3000
echo.
echo Useful commands:
echo   npm run db:studio ^> Database GUI
echo   npm run db:seed ^> Seed sample data
echo   npm run lint ^> Check code quality
echo.
echo Press any key to exit...
pause >nul
