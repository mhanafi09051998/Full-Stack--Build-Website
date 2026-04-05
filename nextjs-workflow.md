# Next.js Full-Stack Setup Workflow

## Project: Modern Web Application Stack

**Tech Stack:**
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React
- shadcn/ui
- Prisma ORM
- PostgreSQL
- ESLint

---

## Step 1: Initialize Next.js Project

```bash
npx create-next-app@latest <project-name> \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm
```

**Example:**
```bash
npx create-next-app@latest my-app \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm
```

**What this creates:**
- `/src/app` - App Router structure
- `/src/components` - React components
- `/public` - Static assets
- `tailwind.config.ts` - Tailwind configuration
- `next.config.mjs` - Next.js configuration
- `tsconfig.json` - TypeScript configuration

---

## Step 2: Setup shadcn/ui

```bash
cd <project-name>
npx shadcn@latest init
```

**When prompted, choose:**
```
✔ Would you like to use TypeScript? … yes
✔ Which style would you like to use? › Default
✔ Which color would you like to use as base color? › slate
✔ Where is your global CSS file? … src/app/globals.css
✔ Do you want to use CSS variables for colors? … yes
✔ Where is your tailwind.config.js located? … tailwind.config.ts
✔ Configure the import alias for components? … @/components
✔ Configure the import alias for utils? … @/lib/utils
```

**Add essential components:**
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add form
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add sonner  # for notifications
npx shadcn@latest add separator
npx shadcn@latest add textarea
```

**What this creates:**
- `/components/ui/` - All shadcn/ui components
- `/lib/utils.ts` - Utility functions (cn for class merging)
- Updates `tailwind.config.ts` with shadcn colors
- Updates `src/app/globals.css` with CSS variables

---

## Step 3: Install Lucide React

```bash
npm install lucide-react
```

**Usage example:**
```tsx
import { Home, User, Settings } from 'lucide-react'

// In your component
<Home className="w-5 h-5" />
```

---

## Step 4: Setup Prisma with PostgreSQL

### 4.1 Initialize Prisma

```bash
npx prisma init
```

**This creates:**
- `/prisma/schema.prisma` - Prisma schema file
- `/prisma/dev.db` - SQLite database (for development only)
- `.env` - Environment variables file

### 4.2 Configure prisma/schema.prisma

Update `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  password  String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
}
```

### 4.3 Install Prisma Client

```bash
npm install @prisma/client
```

### 4.4 Generate Prisma Client

```bash
npx prisma generate
```

### 4.5 Create Prisma Client Instance

Create `src/lib/prisma.ts`:

```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

---

## Step 5: Environment Configuration

### 5.1 Update .env

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/dbname?schema=public"

# Next.js
NEXT_PUBLIC_APP_NAME="My App"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Optional: Authentication (if using NextAuth.js/Clerk/Auth0)
# AUTH_SECRET="your-secret-key"
```

### 5.2 Create .env.example

```bash
cp .env .env.example
```

Edit `.env.example` to remove actual credentials:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/dbname?schema=public"

# Next.js
NEXT_PUBLIC_APP_NAME="My App"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## Step 6: Database Setup (PostgreSQL)

### Option A: Local PostgreSQL

1. **Install PostgreSQL:**
   - **macOS:** `brew install postgresql`
   - **Ubuntu/Debian:** `sudo apt-get install postgresql postgresql-contrib`
   - **Windows:** Download from postgresql.org or use WSL

2. **Create database:**
   ```bash
   psql -U postgres
   CREATE DATABASE myapp;
   CREATE USER myuser WITH PASSWORD 'mypassword';
   GRANT ALL PRIVILEGES ON DATABASE myapp TO myuser;
   \q
   ```

3. **Update .env:**
   ```env
   DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/myapp?schema=public"
   ```

### Option B: Neon/PlanetScale/Supabase (Recommended for production)

1. **Create account and database** on your chosen provider
2. **Get connection string** (ssl mode required)
3. **Update .env** with the connection string

### Option C: Docker (Quick local setup)

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:17-alpine
    restart: unless-stopped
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
```

Run:
```bash
docker-compose up -d
```

---

## Step 7: Push Schema to Database

```bash
npx prisma db push
```

**For production with migrations:**
```bash
npx prisma migrate dev --name init
```

---

## Step 8: Create Project Structure

Create these directories:

```bash
mkdir -p src/components/{ui,layout,features}
mkdir -p src/lib/{db,utils,auth,validators}
mkdir -p src/types
mkdir -p app/api
mkdir -p app/(auth)
mkdir -p app/(dashboard)
```

---

## Step 9: Create Base Layout

Update `src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'My App',
  description: 'Built with Next.js, Tailwind, shadcn/ui, Prisma, PostgreSQL',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.variable)}>
        <SiteHeader />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  )
}
```

---

## Step 10: Create Sample Components

### 10.1 Site Header (`src/components/layout/site-header.tsx`)

```tsx
'use client'

import Link from 'next/link'
import { Home, User, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Home className="h-6 w-6" />
          <span className="font-bold text-xl">My App</span>
        </Link>
        <nav className="flex items-center space-x-4">
          <Button variant="ghost" asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/about">About</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <User className="h-4 w-4" />
          </Button>
        </nav>
      </div>
    </header>
  )
}
```

### 10.2 Site Footer (`src/components/layout/site-footer.tsx`)

```tsx
import { Heart } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t py-6">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <p>
          Built with <Heart className="inline h-4 w-4 text-red-500" /> using Next.js, Tailwind, shadcn/ui, Prisma & PostgreSQL
        </p>
      </div>
    </footer>
  )
}
```

---

## Step 11: Create Homepage

Update `src/app/page.tsx`:

```tsx
import Link from 'next/link'
import { ArrowRight, Code, Database, Sparkles, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="text-center space-y-6 max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm">
          <Sparkles className="mr-2 h-4 w-4" />
          Modern Full-Stack Template
        </div>
        <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl">
          Build Powerful Web Apps
          <br />
          <span className="text-primary">Faster Than Ever</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          Production-ready stack with Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Lucide icons, Prisma ORM, and PostgreSQL.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="https://github.com" target="_blank">
              View on GitHub
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <Card>
          <CardHeader>
            <Zap className="h-10 w-10 text-primary" />
            <CardTitle>Lightning Fast</CardTitle>
            <CardDescription>Next.js 15 with App Router and optimized builds</CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Code className="h-10 w-10 text-primary" />
            <CardTitle>Type-Safe</CardTitle>
            <CardDescription>Full TypeScript support with Prisma type safety</CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Database className="h-10 w-10 text-primary" />
            <CardTitle>PostgreSQL Ready</CardTitle>
            <CardDescription>Prisma ORM configured with migrations support</CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Sparkles className="h-10 w-10 text-primary" />
            <CardTitle>Beautiful UI</CardTitle>
            <CardDescription>shadcn/ui components with Tailwind CSS</CardDescription>
          </CardHeader>
        </Card>
      </section>
    </div>
  )
}
```

---

## Step 12: Create Dashboard Page

Create `app/dashboard/page.tsx`:

```tsx
import { Suspense } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Users, FileText, Activity } from 'lucide-react'
import { prisma } from '@/lib/prisma'

async function getStats() {
  const [users, posts] = await Promise.all([
    prisma.user.count(),
    prisma.post.count(),
  ])

  return { users, posts }
}

export default async function DashboardPage() {
  const stats = await getStats()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your application
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create New
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.users}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.posts}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Growth</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12%</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates from your application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">No recent activity</p>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Manage Users
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              View Posts
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Activity className="mr-2 h-4 w-4" />
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
```

---

## Step 13: Seed Database (Optional)

Create `prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create sample users
  const user1 = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      name: 'John Doe',
    },
  })

  const user2 = await prisma.user.upsert({
    where: { email: 'jane@example.com' },
    update: {},
    create: {
      email: 'jane@example.com',
      name: 'Jane Smith',
    },
  })

  // Create sample posts
  await prisma.post.createMany({
    data: [
      {
        title: 'Getting Started with Next.js',
        content: 'Next.js is a React framework for production...',
        published: true,
        authorId: user1.id,
      },
      {
        title: 'Why TypeScript Matters',
        content: 'TypeScript adds static type definitions to JavaScript...',
        published: true,
        authorId: user2.id,
      },
      {
        title: 'Tailwind CSS Tips',
        content: 'Tailwind CSS is a utility-first CSS framework...',
        published: false,
        authorId: user1.id,
      },
    ],
    skipDuplicates: true,
  })

  console.log(`Seed completed: ${user1.email}, ${user2.email}`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
```

Add to `package.json`:

```json
{
  "prisma": {
    "seed": "tsx prisma/seed.ts"
  }
}
```

Install tsx:
```bash
npm install -D tsx
```

Run seed:
```bash
npx prisma db seed
```

---

## Step 14: Update package.json Scripts

Your `package.json` should include:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "db:studio": "prisma studio",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:seed": "prisma db seed",
    "db:reset": "prisma migrate reset"
  },
  "devDependencies": {
    "tsx": "^4.19.0"
  }
}
```

---

## Step 15: Development Workflow

### Start Development Server
```bash
npm run dev
```
Open http://localhost:3000

### Open Prisma Studio (Database GUI)
```bash
npm run db:studio
```
Opens http://localhost:5555

### Run Database Migrations
```bash
npm run db:migrate
```

### Generate Prisma Client (after schema changes)
```bash
npx prisma generate
```

### Lint Code
```bash
npm run lint
```

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm run start
```

---

## Step 16: Additional Components (Recommended)

### 16.1 Add Forms with React Hook Form

```bash
npm install react-hook-form @hookform/resolvers zod
npx shadcn@latest add form
```

### 16.2 Add Table Component

```bash
npx shadcn@latest add table
```

### 16.3 Add Toast Notifications (already included with sonner)

```bash
npx shadcn@latest add toast
```

### 16.4 Add Avatar Component

```bash
npx shadcn@latest add avatar
```

### 16.5 Add Dropdown Menu (already included)

---

## Step 17: API Routes Example

Create `app/api/users/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(users)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const { email, name, password } = await request.json()

    const user = await prisma.user.create({
      data: {
        email,
        name,
        password, // In production, hash this with bcrypt!
      },
    })

    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
```

---

## Step 18: Type Definitions

Create `src/types/index.ts`:

```typescript
export interface User {
  id: string
  email: string
  name?: string
  createdAt: Date
  updatedAt: Date
}

export interface Post {
  id: string
  title: string
  content?: string
  published: boolean
  authorId: string
  author: User
  createdAt: Date
  updatedAt: Date
}
```

---

## Step 19: Authentication (Optional)

### Option A: NextAuth.js (Recommended)

```bash
npm install next-auth@beta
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
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        })

        if (!user || !user.password) {
          return null
        }

        const isValid = await compare(credentials.password, user.password)

        if (!isValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async session({ session, token }) {
      if (token?.sub) {
        session.user.id = token.sub
      }
      return session
    },
  },
})
```

Update `src/types/index.ts`:
```typescript
import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
    } & DefaultSession['user']
  }
}
```

---

## Step 20: Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET` (if using auth)
4. Deploy!

### Database Migration in Production

```bash
npx prisma migrate deploy
```

---

## Complete File Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (dashboard)/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   └── posts/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── template.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── site-header.tsx
│   │   │   └── site-footer.tsx
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   └── sonner.tsx
│   │   └── features/
│   ├── lib/
│   │   ├── db/
│   │   │   └── prisma.ts
│   │   ├── utils.ts
│   │   ├── validators/
│   │   └── auth/
│   ├── types/
│   │   └── index.ts
│   └── middleware.ts (if using auth)
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
├── public/
│   ├── icons/
│   └── images/
├── .env
├── .env.example
├── .gitignore
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Quick Reference Commands

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build for production
npm run start                  # Start production server
npm run lint                   # Run ESLint

# Database
npx prisma studio              # Open database GUI
npx prisma db push            # Push schema to DB
npx prisma migrate dev        # Create & run migration
npx prisma db seed            # Seed database
npx prisma generate           # Generate Prisma Client
npx prisma validate           # Validate schema

# shadcn/ui
npx shadcn@latest add <name>  # Add component
npx shadcn@latest init        # Initialize
npx shadcn@latest registry    # Browse components

# Create Next.js component
npx nx g @shadcn/ui:button     # Generate button component
```

---

## Best Practices

1. **Always validate user input** with Zod
2. **Hash passwords** with bcrypt or argon2
3. **Use parameterized queries** (Prisma handles this automatically)
4. **Keep secrets in .env**, never commit them
5. **Use proper TypeScript types** everywhere
6. **Implement error boundaries** in React components
7. **Optimize images** with Next.js Image component
8. **Add loading states** for async operations
9. **Implement proper error handling** in API routes
10. **Write unit tests** for critical functions
11. **Use ESLint** and fix all warnings
12. **Commit migrations** to version control, not dev.db

---

## Next Steps After Setup

1. **Connect to real PostgreSQL** (update DATABASE_URL)
2. **Push schema**: `npx prisma db push`
3. **Seed database**: `npx prisma db seed`
4. **Add authentication** (NextAuth.js, Clerk, or Auth0)
5. **Add API routes** for your specific features
6. **Add unit tests** with Jest/Vitest
7. **Setup CI/CD** on Vercel/GitHub Actions
8. **Add monitoring** (Sentry, LogRocket)
9. **Add analytics** (Plausible, PostHog, Google Analytics)
10. **Optimize performance** (Core Web Vitals)

---

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui Docs](https://ui.shadcn.com)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [Vercel Deployment](https://vercel.com/docs)

---

**You're ready to build! Start with:**
```bash
cd <project-name>
npm run dev
```

Open http://localhost:3000 and see your new app!
