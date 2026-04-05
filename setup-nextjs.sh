#!/bin/bash

# Next.js Full-Stack Setup Script
# This script automates the initial project setup

set -e  # Exit on error

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Next.js Full-Stack Setup Script${NC}"
echo "=================================="

# Get project name
if [ -z "$1" ]; then
  read -p "Enter project name (default: my-app): " PROJECT_NAME
  PROJECT_NAME=${PROJECT_NAME:-my-app}
else
  PROJECT_NAME=$1
fi

echo -e "\n${GREEN}📦 Creating Next.js project: $PROJECT_NAME${NC}"

# Step 1: Create Next.js app
npx create-next-app@latest "$PROJECT_NAME" \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm

cd "$PROJECT_NAME"

echo -e "\n${GREEN}⚙️  Setting up shadcn/ui${NC}"

# Step 2: Initialize shadcn/ui (accept defaults automatically)
echo "yes" | npx shadcn@latest init

# Step 3: Add essential shadcn components
COMPONENTS=(
  "button"
  "card"
  "input"
  "label"
  "form"
  "dialog"
  "dropdown-menu"
  "sonner"
  "separator"
  "textarea"
)

for component in "${COMPONENTS[@]}"; do
  echo -e "${BLUE}Adding $component...${NC}"
  npx shadcn@latest add "$component" > /dev/null 2>&1
done

echo -e "\n${GREEN}📦 Installing Lucide React${NC}"
npm install lucide-react

echo -e "\n${GREEN}🗄️  Setting up Prisma${NC}"

# Step 4: Initialize Prisma
npx prisma init

# Update .env with placeholder
cat > .env << 'EOF'
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/dbname?schema=public"

# Next.js
NEXT_PUBLIC_APP_NAME="My App"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
EOF

echo -e "${GREEN}✅ Created .env file${NC}"

# Step 5: Create project structure
echo -e "\n${GREEN}📁 Creating project structure${NC}"
mkdir -p src/components/{ui,layout,features}
mkdir -p src/lib/{db,utils,auth,validators}
mkdir -p src/types
mkdir -p app/api

# Step 6: Create Prisma client instance
cat > src/lib/prisma.ts << 'EOF'
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
EOF

echo -e "${GREEN}✅ Created src/lib/prisma.ts${NC}"

# Step 7: Update package.json scripts
echo -e "\n${GREEN}📝 Updating package.json scripts${NC}"
npx json -I -f package.json -e 'this.scripts["db:studio"]="prisma studio"'
npx json -I -f package.json -e 'this.scripts["db:push"]="prisma db push"'
npx json -I -f package.json -e 'this.scripts["db:migrate"]="prisma migrate dev"'
npx json -I -f package.json -e 'this.scripts["db:seed"]="prisma db seed"'
npx json -I -f package.json -e 'this.scripts["db:reset"]="prisma migrate reset"'

# Add devDependency for tsx
npx json -I -f package.json -e 'this.devDependencies = this.devDependencies || {}; this.devDependencies.tsx = "^4.19.0"'

# Step 8: Create .env.example
cp .env .env.example
sed -i 's/postgresql:\/\/username:password@localhost:5432\/dbname?schema=public/postgresql:\/\/USER:PASSWORD@HOST:5432/DATABASE?schema=public/' .env.example

echo -e "\n${GREEN}🎉 Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. cd $PROJECT_NAME"
echo "2. Install tsx: npm install -D tsx"
echo "3. Configure your database in .env (DATABASE_URL)"
echo "4. Push schema: npx prisma db push"
echo "5. Start dev server: npm run dev"
echo ""
echo -e "${BLUE}📚 See nextjs-workflow.md for full documentation${NC}"
