# 🚀 Next.js Full-Stack Workflow - Complete Setup Guide

Welcome! This workflow provides everything you need to build a production-ready full-stack web application with modern tools.

## 📦 What's Included

### 🎯 Complete Stack
- **Next.js 15** - Latest React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful, accessible component library
- **Lucide React** - Consistent icon set
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Production-grade database

### 📁 Deliverables

1. **`nextjs-workflow.md`** - Comprehensive setup documentation
   - Step-by-step installation guide
   - Project structure
   - Component examples
   - Best practices

2. **`setup-agent.js`** - Automated interactive setup script
   - Guided wizard with prompts
   - Automates entire setup process
   - Creates all files and configurations

3. **`setup-nextjs.sh`** - Bash script for automated setup
   - Non-interactive setup
   - Quick project bootstrap

4. **`docker-compose.yml`** - PostgreSQL Docker setup
   - Easy local database
   - Volume persistence
   - Health checks

5. **`.env.docker`** - Environment configuration for Docker
   - Pre-configured for docker-compose

6. **`SETUP-README.md`** - Quick reference guide
   - Commands cheatsheet
   - Troubleshooting
   - Deployment guide

7. **`API-ROUTES-GUIDE.md`** - Complete API development guide
   - CRUD patterns
   - Authentication
   - Validation
   - Performance tips

---

## 🎬 Quick Start (3 Options)

### Option 1: Interactive Setup (Recommended for beginners)

```bash
# Install dependencies
npm install inquirer chalk

# Run the interactive wizard
node setup-agent.js
```

Follow the prompts to configure your project.

### Option 2: Bash Script (Fastest)

```bash
# Make executable
chmod +x setup-nextjs.sh

# Create project with name
./setup-nextjs.sh my-app

# Or prompt for name
./setup-nextjs.sh
```

### Option 3: Manual Setup (Full control)

Follow the detailed guide in `nextjs-workflow.md` (20 steps).

---

## 📋 Post-Setup Checklist

After running the setup script:

- [ ] **Configure database** in `.env` file
  - [ ] Local PostgreSQL connection string
  - [ ] Or use Docker: `docker-compose up -d`

- [ ] **Push schema** to database
  ```bash
  npx prisma db push
  ```

- [ ] **Seed data** (optional)
  ```bash
  npx prisma db seed
  ```

- [ ] **Start development server**
  ```bash
  npm run dev
  ```

- [ ] **Open browser** to http://localhost:3000

- [ ] **Access Prisma Studio** (database GUI)
  ```bash
  npm run db:studio
  # Opens http://localhost:5555
  ```

---

## 🗂️ Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── (auth)/           # Auth pages (optional)
│   │   ├── (dashboard)/      # Protected pages
│   │   ├── api/              # API routes
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Homepage
│   ├── components/
│   │   ├── layout/           # Header, Footer
│   │   │   ├── site-header.tsx
│   │   │   └── site-footer.tsx
│   │   ├── ui/               # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── sonner.tsx
│   │   │   ├── separator.tsx
│   │   │   └── textarea.tsx
│   │   └── features/         # Your custom components
│   ├── lib/
│   │   ├── db/
│   │   │   └── prisma.ts     # Prisma client
│   │   ├── utils.ts          # cn() utility
│   │   ├── auth/             # Auth config
│   │   └── validators/       # Zod schemas
│   └── types/
│       └── index.ts          # TypeScript types
├── prisma/
│   ├── schema.prisma         # Database schema
│   ├── seed.ts               # Sample data
│   └── migrations/           # Migration history
├── .env                      # Environment (gitignored)
├── .env.example              # Example env vars
├── docker-compose.yml        # PostgreSQL Docker
├── next.config.mjs           # Next.js config
├── tailwind.config.ts        # Tailwind config
└── package.json              # Dependencies
```

---

## 🔧 Essential Commands

### Development
```bash
npm run dev           # Start dev server (localhost:3000)
npm run build         # Production build
npm run start         # Start production server
npm run lint          # ESLint check
```

### Database
```bash
npx prisma studio           # GUI for database
npx prisma db push          # Push schema to DB
npx prisma migrate dev      # Create & run migration
npx prisma db seed          # Seed with sample data
npx prisma db reset         # Reset database
npx prisma generate         # Generate Prisma Client
npx prisma validate         # Validate schema
```

### Components
```bash
npx shadcn@latest add [name]     # Add component
npx shadcn@latest init          # Reinitialize
npx shadcn@latest registry      # Browse components
```

---

## 🎨 Adding Features

### 1. Add a New Component

```bash
cd my-app
npx shadcn@latest add table
npx shadcn@latest add pagination
npx shadcn@latest add alert
```

### 2. Create API Endpoint

```bash
# Create file structure
mkdir -p app/api/posts

# Create route handler
# app/api/posts/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const posts = await prisma.post.findMany()
  return NextResponse.json({ success: true, data: posts })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const post = await prisma.post.create({ data: body })
  return NextResponse.json({ success: true, data: post }, { status: 201 })
}
```

See **API-ROUTES-GUIDE.md** for comprehensive examples.

### 3. Add Authentication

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
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const user = await prisma.user.findUnique({
          where: { email: credentials?.email }
        })

        if (!user?.password) return null

        const valid = await compare(credentials!.password, user.password)
        return valid ? { id: user.id, email: user.email, name: user.name } : null
      }
    })
  ],
  pages: { signIn: '/login' },
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
})
```

---

## 🐳 Docker Setup (PostgreSQL)

1. **Start database:**
```bash
docker-compose up -d
```

2. **Update `.env`:**
```env
DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/myapp?schema=public"
```

3. **Push schema:**
```bash
npx prisma db push
```

4. **Stop database:**
```bash
docker-compose down
```

**Note:** For macOS/Windows Docker Desktop, use `host.docker.internal` instead of `localhost` in DATABASE_URL if running Next.js inside Docker.

---

## 🚀 Deployment

### Vercel (Easiest)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables:
   - `DATABASE_URL` (Neon/Supabase recommended)
   - `NEXTAUTH_SECRET` (if using auth)
4. Deploy!

**Build command:** `npm run build`
**Output directory:** `.next`

### Railway/Render

1. Connect repository
2. Add PostgreSQL service
3. Set environment variables
4. Deploy

**Important:** Run `npx prisma generate` and `npx prisma db push` during build.

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| **nextjs-workflow.md** | Complete setup guide (20 steps) |
| **SETUP-README.md** | Quick reference & cheatsheet |
| **API-ROUTES-GUIDE.md** | API development patterns |
| **docker-compose.yml** | PostgreSQL Docker setup |
| **.env.docker** | Docker environment template |

---

## 🎯 Next Steps After Setup

1. **Customize the UI** - Modify components, add your brand
2. **Add your domain models** - Update `prisma/schema.prisma`
3. **Build API routes** - Create your backend logic
4. **Add authentication** - NextAuth.js, Clerk, or Auth0
5. **Add forms** - React Hook Form + Zod
6. **Write tests** - Jest/Vitest for critical paths
7. **Deploy** - Vercel, Railway, or your own server
8. **Monitor** - Sentry, LogRocket, analytics
9. **Optimize** - Images, fonts, Core Web Vitals
10. **Scale** - Caching, CDN, database optimization

---

## 🆘 Common Issues & Solutions

### "Cannot find module '@prisma/client'"
```bash
npx prisma generate
# or
npm install @prisma/client && npx prisma generate
```

### "Port 3000 already in use"
```bash
# Use different port
PORT=3001 npm run dev
```

### "Database connection failed"
1. Check if PostgreSQL is running: `docker ps` or `pg_isready`
2. Verify DATABASE_URL in `.env`
3. Ensure database exists: `psql -U postgres -l`
4. Push schema: `npx prisma db push`

### "shadcn components not found"
```bash
npx shadcn@latest add [component-name]
# or reinitialize
npx shadcn@latest init
```

### "Module not found: Can't resolve 'lucide-react'"
```bash
npm install lucide-react
```

---

## 📖 Additional Resources

- **[Next.js Docs](https://nextjs.org/docs)** - Framework documentation
- **[shadcn/ui](https://ui.shadcn.com)** - Component docs & examples
- **[Prisma Docs](https://www.prisma.io/docs)** - Database & ORM guide
- **[Tailwind CSS](https://tailwindcss.com/docs)** - Styling reference
- **[Lucide Icons](https://lucide.dev)** - Icon browser

---

## 🤝 Contributing

Found a bug or have improvements? Contributions are welcome!

---

**Ready to build?** Run `node setup-agent.js` and start creating! 🚀

---

## 📞 Support

- Check **SETUP-README.md** for troubleshooting
- Review **API-ROUTES-GUIDE.md** for API help
- See **nextjs-workflow.md** for detailed explanations

---

**Built with modern tools for modern developers. Happy coding!** 🎉
