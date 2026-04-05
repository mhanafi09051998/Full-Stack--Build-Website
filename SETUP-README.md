# Next.js Full-Stack Workflow Agent

Interactive CLI tool to set up a production-ready Next.js application with modern stack.

## 🚀 Quick Start

### Option 1: Bash Script (Linux/macOS/WSL)

```bash
# Make executable
chmod +x setup-nextjs.sh

# Run with project name
./setup-nextjs.sh my-awesome-app

# Or run without arguments (will prompt for name)
./setup-nextjs.sh
```

### Option 2: Node.js Agent (Interactive)

```bash
# Install dependencies first
npm install inquirer chalk

# Run the agent
node setup-agent.js
```

### Option 3: Manual Setup

Follow the comprehensive guide in `nextjs-workflow.md`.

---

## 📦 What Gets Installed

### Core Stack
- ✅ **Next.js 15** with App Router
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **ESLint** for code quality

### UI Components
- ✅ **shadcn/ui** - Beautiful, accessible components
- ✅ **Lucide React** - Icon library
- Components included: Button, Card, Input, Label, Form, Dialog, Dropdown Menu, Sonner (toasts), Separator, Textarea

### Backend & Database
- ✅ **Prisma ORM** - Type-safe database client
- ✅ **PostgreSQL** - Production database
- ✅ Pre-configured User and Post models
- ✅ Database seed script with sample data

### Structure
```
src/
├── app/              # App Router pages
│   ├── (auth)/       # Authentication pages (optional)
│   ├── (dashboard)/  # Dashboard pages (optional)
│   ├── api/          # API routes
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Homepage
├── components/
│   ├── layout/       # Header, Footer
│   ├── ui/           # shadcn/ui components
│   └── features/     # Feature-specific components
├── lib/
│   ├── db/           # Prisma client
│   ├── utils.ts      # Utility functions
│   └── auth/         # Auth utilities (optional)
└── types/            # TypeScript type definitions
```

---

## 📖 Post-Setup Steps

### 1. Configure Database

#### Option A: Local PostgreSQL
```bash
# Create database
createdb myapp

# Or with psql
psql -U postgres -c "CREATE DATABASE myapp;"
```

Update `.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/myapp?schema=public"
```

#### Option B: Docker (Easiest)
```bash
# Create docker-compose.yml in project root
version: '3.8'
services:
  postgres:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: myuser
      POSTGRES_PASSWORD: mypassword
      POSTGRES_DB: myapp
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:

# Start database
docker-compose up -d
```

#### Option C: Cloud (Neon, Supabase, PlanetScale)
- Create account and database
- Get connection string (include SSL parameters)
- Update `.env` with connection string

### 2. Push Schema to Database

```bash
npx prisma db push
```

### 3. Seed Database (Optional)

```bash
npx prisma db seed
```

This creates:
- 2 sample users: john@example.com, jane@example.com
- 2 sample posts

### 4. Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

---

## 🔧 Available Scripts

```bash
# Development
npm run dev           # Start dev server (http://localhost:3000)
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run ESLint

# Database
npm run db:studio     # Open Prisma Studio (http://localhost:5555)
npm run db:push       # Push schema to database
npm run db:migrate    # Create and run migration
npm run db:seed       # Seed database
npm run db:reset      # Reset database (drop & recreate)
npx prisma validate   # Validate Prisma schema
```

---

## 🎨 Adding More Components

```bash
# Navigate to project directory
cd my-app

# Add any shadcn/ui component
npx shadcn@latest add [component-name]

# Example components:
npx shadcn@latest add table
npx shadcn@latest add navigation-menu
npx shadcn@latest add tabs
npx shadcn@latest add sheet
npx shadcn@latest add toast
npx shadcn@latest add popover
npx shadcn@latest add calendar
```

Browse all components: https://ui.shadcn.com/docs/components

---

## 🔐 Adding Authentication (Optional)

### NextAuth.js (Recommended)

```bash
npm install next-auth@beta bcrypt
npx shadcn@latest add card
```

Create `app/api/auth/[...nextauth]/route.ts`:
```typescript
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '@/lib/prisma'
import { compare } from 'bcrypt'

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: {
    signIn: '/login',
  },
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })

        if (!user || !user.password) return null

        const isValid = await compare(credentials.password, user.password)
        if (!isValid) return null

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      }
    })
  ],
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
})
```

---

## 🗄️ Database Schema

The initial schema includes:

### User Model
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  password  String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Post Model
```prisma
model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables:
   ```
   DATABASE_URL=your_postgres_connection_string
   NEXTAUTH_SECRET=random_secret_key (if using auth)
   ```
4. Deploy!

### Railway/Render

1. Connect GitHub repository
2. Add PostgreSQL database
3. Set environment variables
4. Deploy

### Database Migrations in Production

```bash
# Run migrations on production
npx prisma migrate deploy

# Or use the Vercel/Railway build command
npx prisma generate && npx prisma db push
```

---

## 📁 File Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── (auth)/           # Auth pages (optional)
│   │   ├── (dashboard)/      # Dashboard pages (optional)
│   │   ├── api/              # API routes
│   │   │   ├── auth/         # NextAuth route
│   │   │   ├── users/        # User API
│   │   │   └── posts/        # Post API
│   │   ├── globals.css       # Global styles + Tailwind
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Homepage
│   ├── components/
│   │   ├── layout/           # Layout components
│   │   │   ├── site-header.tsx
│   │   │   └── site-footer.tsx
│   │   ├── ui/               # shadcn/ui components
│   │   └── features/         # Feature components
│   ├── lib/
│   │   ├── db/
│   │   │   └── prisma.ts     # Prisma client instance
│   │   ├── utils.ts          # Utility functions (cn)
│   │   ├── auth/             # Auth config (optional)
│   │   └── validators/       # Zod schemas
│   └── types/
│       └── index.ts          # TypeScript types
├── prisma/
│   ├── schema.prisma         # Database schema
│   ├── seed.ts               # Seed script
│   └── migrations/           # Migration files
├── .env                      # Environment variables (gitignored)
├── .env.example              # Example env vars
├── next.config.mjs           # Next.js config
├── tailwind.config.ts        # Tailwind config
├── tsconfig.json             # TypeScript config
└── package.json              # Dependencies
```

---

## 🎯 Next Steps

1. **Add Authentication** - NextAuth.js, Clerk, or Auth0
2. **Add Forms** - React Hook Form + Zod validation
3. **Add Tables** - shadcn/ui table component
4. **Add API Routes** - Build your backend features
5. **Add Tests** - Jest/Vitest for unit tests
6. **Add Analytics** - Plausible, PostHog, or Google Analytics
7. **Add Monitoring** - Sentry for error tracking
8. **Add CI/CD** - GitHub Actions or Vercel hooks

---

## 🆘 Troubleshooting

### "prisma: command not found"
```bash
npm install -D prisma
npx prisma generate
```

### Database connection error
- Check if PostgreSQL is running: `pg_isready` or `docker ps`
- Verify DATABASE_URL in .env
- Ensure database exists: `psql -U postgres -l`

### shadcn components not working
```bash
npx shadcn@latest add [component-name]
# Or re-initialize
npx shadcn@latest init
```

### Port 3000 already in use
```bash
# Change port
PORT=3001 npm run dev

# Or kill process on port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

---

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 🤝 Contributing

Found a bug or want to improve the setup script? Contributions are welcome!

---

**Made with ❤️ for modern web development**
