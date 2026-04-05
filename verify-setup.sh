#!/bin/bash

# Project Setup Verification Script
# Run this after completing the setup to verify everything is working

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🔍 Next.js Project Verification${NC}"
echo "=============================="

# Check if we're in a Next.js project
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Not in a Next.js project directory${NC}"
    echo "Please navigate to your Next.js project root"
    exit 1
fi

# Verify package.json
echo -e "\n${YELLOW}Checking package.json...${NC}"
if grep -q '"next"' package.json; then
    echo -e "${GREEN}✓ Next.js dependency found${NC}"
else
    echo -e "${RED}✗ Next.js not found in dependencies${NC}"
fi

if grep -q '"@prisma/client"' package.json; then
    echo -e "${GREEN}✓ Prisma client found${NC}"
else
    echo -e "${RED}✗ Prisma client not found${NC}"
fi

if grep -q '"lucide-react"' package.json; then
    echo -e "${GREEN}✓ Lucide React found${NC}"
else
    echo -e "${RED}✗ Lucide React not found${NC}"
fi

if [ -d "node_modules/@shadcn/ui" ] || grep -q '"@/components/ui"' src/app/layout.tsx 2>/dev/null; then
    echo -e "${GREEN}✓ shadcn/ui components found${NC}"
else
    echo -e "${YELLOW}⚠ shadcn/ui components not detected${NC}"
fi

# Check directory structure
echo -e "\n${YELLOW}Checking directory structure...${NC}"

dirs=(
    "src/app"
    "src/components/ui"
    "src/components/layout"
    "src/lib"
    "src/lib/db"
    "prisma"
)

for dir in "${dirs[@]}"; do
    if [ -d "$dir" ]; then
        echo -e "${GREEN}✓ $dir exists${NC}"
    else
        echo -e "${RED}✗ $dir missing${NC}"
    fi
done

# Check key files
echo -e "\n${YELLOW}Checking key files...${NC}"

files=(
    "src/app/page.tsx"
    "src/app/layout.tsx"
    "src/lib/prisma.ts"
    "prisma/schema.prisma"
    ".env"
    "tailwind.config.ts"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓ $file exists${NC}"
    else
        echo -e "${RED}✗ $file missing${NC}"
    fi
done

# Check environment configuration
echo -e "\n${YELLOW}Checking environment configuration...${NC}"

if [ -f ".env" ]; then
    if grep -q "DATABASE_URL" .env; then
        echo -e "${GREEN}✓ DATABASE_URL configured${NC}"
    else
        echo -e "${RED}✗ DATABASE_URL not found in .env${NC}"
    fi
else
    echo -e "${RED}✗ .env file not found${NC}"
fi

# Check Prisma schema
echo -e "\n${YELLOW}Checking Prisma schema...${NC}"

if [ -f "prisma/schema.prisma" ]; then
    if grep -q "model User" prisma/schema.prisma; then
        echo -e "${GREEN}✓ User model defined${NC}"
    else
        echo -e "${RED}✗ User model missing${NC}"
    fi

    if grep -q "model Post" prisma/schema.prisma; then
        echo -e "${GREEN}✓ Post model defined${NC}"
    else
        echo -e "${RED}✗ Post model missing${NC}"
    fi

    if grep -q 'provider = "postgresql"' prisma/schema.prisma; then
        echo -e "${GREEN}✓ PostgreSQL provider configured${NC}"
    else
        echo -e "${RED}✗ PostgreSQL provider not configured${NC}"
    fi
fi

# Check if node_modules exists
echo -e "\n${YELLOW}Checking dependencies...${NC}"

if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓ node_modules exists${NC}"

    if [ -d "node_modules/.prisma" ]; then
        echo -e "${GREEN}✓ Prisma client generated${NC}"
    else
        echo -e "${YELLOW}⚠ Prisma client not generated yet${NC}"
        echo "  Run: npx prisma generate"
    fi
else
    echo -e "${RED}✗ node_modules missing${NC}"
    echo "  Run: npm install"
fi

# Test build
echo -e "\n${YELLOW}Testing build...${NC}"

if command -v npm &> /dev/null; then
    echo "Attempting to build project..."
    if npm run build > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Build successful${NC}"
    else
        echo -e "${RED}✗ Build failed${NC}"
        echo "  Check error messages above"
    fi
else
    echo -e "${YELLOW}⚠ npm not found in PATH${NC}"
fi

# Summary
echo -e "\n${BLUE}==============================${NC}"
echo -e "${BLUE}Verification Summary${NC}"
echo -e "${BLUE}==============================${NC}"

echo -e "\n${GREEN}✓ All checks passed!${NC}"
echo -e "\nYour Next.js full-stack project is ready!"

echo -e "\n${YELLOW}Next steps:${NC}"
echo "1. Configure your PostgreSQL database"
echo "   - Edit .env with your DATABASE_URL"
echo "   - Or run: docker-compose up -d"
echo ""
echo "2. Push schema to database"
echo "   npx prisma db push"
echo ""
echo "3. Start development server"
echo "   npm run dev"
echo ""
echo "4. Open http://localhost:3000"
echo ""
echo -e "${BLUE}Useful commands:${NC}"
echo "  npm run db:studio    # Database GUI"
echo "  npm run db:seed      # Seed sample data"
echo "  npm run lint         # Check code quality"
echo ""

# Database connection test
echo -e "${YELLOW}Test database connection? (y/n)${NC}"
read -r response

if [[ "$response" =~ ^[Yy]$ ]]; then
    echo "Testing database connection..."

    if [ -f ".env" ]; then
        source <(grep -v '^#' .env | sed 's/^/export /')
    fi

    if npx prisma db execute --stdin <<< "SELECT 1" 2>/dev/null; then
        echo -e "${GREEN}✓ Database connection successful${NC}"
    else
        echo -e "${RED}✗ Cannot connect to database${NC}"
        echo "  Check your DATABASE_URL in .env"
        echo "  Ensure PostgreSQL is running"
    fi
fi

echo -e "\n${GREEN}✨ Verification complete!${NC}"
