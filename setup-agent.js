#!/usr/bin/env node

/**
 * Next.js Full-Stack Setup Agent
 * Interactive CLI tool to set up a complete Next.js + Prisma + PostgreSQL project
 */

import { execSync, spawn } from 'child_process'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import process from 'process'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function logStep(message) {
  console.log(`\n${colors.blue}${'='.repeat(60)}${colors.reset}`)
  log(message, 'bright')
  console.log(`${colors.blue}${'='.repeat(60)}${colors.reset}`)
}

function exec(command, options = {}) {
  try {
    log(`> ${command}`, 'yellow')
    const result = execSync(command, { stdio: 'inherit', ...options })
    return result
  } catch (error) {
    log(`✗ Error running command: ${command}`, 'red')
    throw error
  }
}

function runInteractive(command) {
  return new Promise((resolve, reject) => {
    log(`> ${command}`, 'yellow')
    const child = spawn(command, [], { shell: true, stdio: 'inherit' })

    child.on('close', (code) => {
      if (code === 0) {
        resolve()
      } else {
        reject(new Error(`Command exited with code ${code}`))
      }
    })

    child.on('error', (error) => {
      reject(error)
    })
  })
}

async function main() {
  logStep('🚀 Next.js Full-Stack Setup Wizard')
  log('This wizard will create a complete full-stack application with:')
  log('  • Next.js 15 (App Router)')
  log('  • TypeScript')
  log('  • Tailwind CSS')
  log('  • shadcn/ui components')
  log('  • Lucide React icons')
  log('  • Prisma ORM')
  log('  • PostgreSQL database')
  console.log()

  const readline = require('readline')
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve))

  // Get project name
  const projectNameAnswer = await question('Project name (default: my-app): ')
  const projectName = projectNameAnswer.trim() || 'my-app'

  const descriptionAnswer = await question('Project description (optional): ')
  const projectDescription = descriptionAnswer.trim() || 'Built with Next.js, Tailwind, shadcn/ui, Prisma & PostgreSQL'

  rl.close()

  logStep(`📦 Creating Next.js project: ${projectName}`)

  try {
    // Step 1: Create Next.js app
    const createCmd = `npx create-next-app@latest "${projectName}" --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`
    exec(createCmd)

    process.chdir(projectName)

    logStep('⚙️  Setting up shadcn/ui')

    // Initialize shadcn with automated input
    exec('echo "y" | npx shadcn@latest init')

    // Add shadcn components
    const components = [
      'button',
      'card',
      'input',
      'label',
      'form',
      'dialog',
      'dropdown-menu',
      'sonner',
      'separator',
      'textarea',
    ]

    for (const component of components) {
      log(`Adding ${component}...`, 'cyan')
      try {
        exec(`npx shadcn@latest add ${component} --yes`)
      } catch (error) {
        log(`Failed to add ${component}, continuing...`, 'yellow')
      }
    }

    logStep('📦 Installing Lucide React')
    exec('npm install lucide-react')

    logStep('🗄️  Setting up Prisma')

    // Install Prisma
    exec('npm install @prisma/client')
    exec('npx prisma init')

    // Update .env
    const envContent = `# Database
DATABASE_URL="postgresql://username:password@localhost:5432/dbname?schema=public"

# Next.js
NEXT_PUBLIC_APP_NAME="${projectName}"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
`
    writeFileSync('.env', envContent)
    log('✓ Created .env file', 'green')

    // Create prisma schema
    const schemaContent = `generator client {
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
`
    writeFileSync('prisma/schema.prisma', schemaContent)
    log('✓ Created prisma/schema.prisma', 'green')

    // Create Prisma client instance
    const prismaClientContent = `import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
`
    writeFileSync('src/lib/prisma.ts', prismaClientContent)
    log('✓ Created src/lib/prisma.ts', 'green')

    logStep('📁 Creating project structure')

    // Create directories
    mkdirSync('src/components/layout', { recursive: true })
    mkdirSync('src/components/features', { recursive: true })
    mkdirSync('src/lib/auth', { recursive: true })
    mkdirSync('src/lib/validators', { recursive: true })
    mkdirSync('src/types', { recursive: true })
    mkdirSync('app/api', { recursive: true })
    mkdirSync('app/(auth)', { recursive: true })
    mkdirSync('app/(dashboard)', { recursive: true })

    log('✓ Created directory structure', 'green')

    // Update package.json
    const packageJsonPath = 'package.json'
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'))

    packageJson.scripts = {
      ...packageJson.scripts,
      'db:studio': 'prisma studio',
      'db:push': 'prisma db push',
      'db:migrate': 'prisma migrate dev',
      'db:seed': 'prisma db seed',
      'db:reset': 'prisma migrate reset',
    }

    packageJson.devDependencies = {
      ...packageJson.devDependencies,
      tsx: '^4.19.0',
    }

    writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
    log('✓ Updated package.json', 'green')

    // Create seed file
    const seedContent = `import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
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
    ],
    skipDuplicates: true,
  })

  console.log(\`Seed completed: \${user1.email}, \${user2.email}\`)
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
`
    writeFileSync('prisma/seed.ts', seedContent)

    packageJson.prisma = { seed: 'tsx prisma/seed.ts' }
    writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
    log('✓ Created prisma/seed.ts', 'green')

    // Create .env.example
    const envExampleContent = `# Database
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"

# Next.js
NEXT_PUBLIC_APP_NAME="${projectName}"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
`
    writeFileSync('.env.example', envExampleContent)
    log('✓ Created .env.example', 'green')

    // Create SiteHeader component
    const siteHeaderContent = `'use client'

import Link from 'next/link'
import { Home, User, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Home className="h-6 w-6" />
          <span className="font-bold text-xl">${projectName}</span>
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
`
    writeFileSync('src/components/layout/site-header.tsx', siteHeaderContent)
    log('✓ Created src/components/layout/site-header.tsx', 'green')

    // Create SiteFooter component
    const siteFooterContent = `import { Heart } from 'lucide-react'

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
`
    writeFileSync('src/components/layout/site-footer.tsx', siteFooterContent)
    log('✓ Created src/components/layout/site-footer.tsx', 'green')

    // Read existing layout.tsx to preserve any custom content
    const existingLayout = readFileSync('src/app/layout.tsx', 'utf-8')

    // Update layout.tsx if it's the default one
    if (existingLayout.includes('generateMetadata')) {
      const layoutContent = `import type { Metadata } from 'next'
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
  title: '${projectName}',
  description: '${projectDescription}',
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
`
      writeFileSync('src/app/layout.tsx', layoutContent)
      log('✓ Updated src/app/layout.tsx', 'green')
    }

    // Create homepage
    const pageContent = `import Link from 'next/link'
import { ArrowRight, Code, Database, Sparkles, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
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
          ${projectDescription}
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
`
    writeFileSync('src/app/page.tsx', pageContent)
    log('✓ Created src/app/page.tsx', 'green')

    // Create dashboard directory and page
    mkdirSync('app/dashboard', { recursive: true })
    const dashboardContent = `import { Suspense } from 'react'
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
`
    writeFileSync('app/dashboard/page.tsx', dashboardContent)
    log('✓ Created app/dashboard/page.tsx', 'green')

    // Install dependencies
    logStep('📦 Installing dependencies')
    exec('npm install')

    // Generate Prisma client
    logStep('🔨 Generating Prisma Client')
    exec('npx prisma generate')

    logStep('✅ Setup Complete!')
    console.log(`
${colors.green}Your project "${projectName}" is ready!${colors.reset}

${colors.bright}📋 Next steps:${colors.reset}
1. ${colors.yellow}Configure your database${colors.reset}
   - Edit ${colors.cyan}.env${colors.reset} file with your PostgreSQL connection string
   - Or use Docker: ${colors.blue}docker-compose up -d${colors.reset}

2. ${colors.yellow}Push schema to database${colors.reset}
   ${colors.blue}npx prisma db push${colors.reset}

3. ${colors.yellow}Seed the database${colors.reset} (optional)
   ${colors.blue}npx prisma db seed${colors.reset}

4. ${colors.yellow}Start development server${colors.reset}
   ${colors.blue}npm run dev${colors.reset}

5. Open ${colors.blue}http://localhost:3000${colors.reset} in your browser

${colors.bright}🔧 Useful commands:${colors.reset}
- ${colors.blue}npm run db:studio${colors.reset} - Open Prisma Studio (database GUI)
- ${colors.blue}npm run db:migrate${colors.reset} - Create and run migrations
- ${colors.blue}npm run lint${colors.reset} - Check code quality
- ${colors.blue}npm run build${colors.reset} - Build for production
- ${colors.blue}npx prisma validate${colors.reset} - Validate Prisma schema

${colors.bright}📚 Resources:${colors.reset}
- shadcn/ui: ${colors.cyan}https://ui.shadcn.com${colors.reset}
- Prisma: ${colors.cyan}https://www.prisma.io/docs${colors.reset}
- Next.js: ${colors.cyan}https://nextjs.org/docs${colors.reset}

${colors.green}Happy coding! 🎉${colors.reset}
    `)

  } catch (error) {
    log(`\n❌ Setup failed: ${error.message}`, 'red')
    process.exit(1)
  }
}

// Check Node version
const nodeVersion = process.version
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0], 10)
if (majorVersion < 18) {
  log('Error: Node.js 18 or higher is required', 'red')
  process.exit(1)
}

main().catch((error) => {
  log(`Fatal error: ${error.message}`, 'red')
  process.exit(1)
})
