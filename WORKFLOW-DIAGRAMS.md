# Workflow Process Diagram

## Setup Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    Next.js Full-Stack Setup                  │
└─────────────────────────────────────────────────────────────┘
                             │
                             ▼
        ┌────────────────────────────────────┐
        │  Choose Setup Method               │
        │  ┌──────────────────────────────┐ │
        │  │ 1. Interactive Agent         │ │  node setup-agent.js
        │  │ 2. Bash Script               │ │  ./setup-nextjs.sh
        │  │ 3. Manual Guide              │ │  nextjs-workflow.md
        │  └──────────────────────────────┘ │
        └────────────────────────────────────┘
                             │
                             ▼
        ┌────────────────────────────────────┐
        │  Create Next.js Project            │
        │  • TypeScript                      │
        │  • Tailwind CSS                    │
        │  • App Router                      │
        │  • ESLint                          │
        └────────────────────────────────────┘
                             │
                             ▼
        ┌────────────────────────────────────┐
        │  Setup shadcn/ui                   │
        │  • Initialize config               │
        │  • Add 10 components:              │
        │    - Button, Card, Input, Label    │
        │    - Form, Dialog, Dropdown        │
        │    - Sonner, Separator, Textarea   │
        └────────────────────────────────────┘
                             │
                             ▼
        ┌────────────────────────────────────┐
        │  Install & Configure               │
        │  • Lucide React (icons)            │
        │  • Prisma ORM                      │
        │  • PostgreSQL schema               │
        │  • Directory structure             │
        └────────────────────────────────────┘
                             │
                             ▼
        ┌────────────────────────────────────┐
        │  Generate Files                    │
        │  • src/lib/prisma.ts               │
        │  • src/components/layout/          │
        │  • app/layout.tsx                  │
        │  • app/page.tsx (homepage)         │
        │  • app/dashboard/page.tsx          │
        │  • prisma/seed.ts                  │
        └────────────────────────────────────┘
                             │
                             ▼
        ┌────────────────────────────────────┐
        │  Post-Setup                        │
        │  ┌──────────────────────────────┐ │
        │  │ 1. Configure .env            │ │
        │  │ 2. npx prisma db push        │ │
        │  │ 3. npx prisma db seed        │ │
        │  │ 4. npm run dev               │ │
        │  └──────────────────────────────┘ │
        └────────────────────────────────────┘
                             │
                             ▼
                    ┌───────────────┐
                    │  🚀 Ready!    │
                    │  localhost:3000│
                    └───────────────┘
```

---

## Development Workflow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Planning   │────▶│   Develop    │────▶│    Test      │
│              │     │              │     │              │
│ • Schema     │     │ • Components │     │ • npm run    │
│ • Routes     │     │ • Pages      │     │   dev        │
│ • Features   │     │ • APIs       │     │ • db:studio  │
└──────────────┘     └──────────────┘     └──────────────┘
        │                     │                      │
        └─────────────────────┼──────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │   Build & Deploy │
                    │                  │
                    │ • npm run build  │
                    │ • Push to Vercel │
                    │ • Set env vars   │
                    └──────────────────┘
```

---

## Database Workflow

```
┌──────────────┐
│  Design      │
│  Schema      │
│  prisma/      │
│  schema.prisma│
└──────────────┘
        │
        ▼
┌──────────────┐     ┌──────────────┐
│  Development │────▶│  Migration   │
│              │     │              │
│ • db push    │     │ • db migrate │
│ • db seed    │     │ • prisma     │
│ • db studio  │     │   generate    │
└──────────────┘     └──────────────┘
        │
        ▼
┌──────────────┐
│  Production  │
│              │
│ • db push    │
│ • migrate    │
│   deploy     │
└──────────────┘
```

---

## Component Architecture

```
┌─────────────────────────────────────────────┐
│            App (app/)                       │
│  ┌─────────────────────────────────────┐  │
│  │ Layout (layout.tsx)                 │  │
│  │  ┌──────────────────────────────┐  │  │
│  │  │ SiteHeader                   │  │  │
│  │  │  └─> components/layout/      │  │  │
│  │  └──────────────────────────────┘  │  │
│  │  ┌──────────────────────────────┐  │  │
│  │  │ Main Content                 │  │  │
│  │  │  └─> app/page.tsx            │  │  │
│  │  │  └─> app/dashboard/page.tsx │  │  │
│  │  └──────────────────────────────┘  │  │
│  │  ┌──────────────────────────────┐  │  │
│  │  │ SiteFooter                   │  │  │
│  │  │  └─> components/layout/      │  │  │
│  │  └──────────────────────────────┘  │  │
│  └─────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────┐
│         Components (components/)            │
│  ┌──────────────┐     ┌──────────────┐    │
│  │ shadcn/ui    │     │   Layout     │    │
│  │              │     │              │    │
│  │ • Button     │     │ • Header     │    │
│  │ • Card       │     │ • Footer     │    │
│  │ • Form       │     │              │    │
│  │ • Input      │     └──────────────┘    │
│  │ • Dialog     │                        │
│  └──────────────┘                        │
└─────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────┐
│           Library (lib/)                    │
│  ┌──────────────┐     ┌──────────────┐    │
│  │ Database     │     │   Utils      │    │
│  │              │     │              │    │
│  │ • prisma.ts  │     │ • cn()       │    │
│  └──────────────┘     └──────────────┘    │
└─────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────┐
│           API Routes (app/api/)             │
│  ┌──────────────┐     ┌──────────────┐    │
│  │ users/       │     │   posts/     │    │
│  │              │     │              │    │
│  │ • GET        │     │ • GET        │    │
│  │ • POST       │     │ • POST       │    │
│  └──────────────┘     └──────────────┘    │
└─────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────┐
│           Database (PostgreSQL)             │
│  ┌─────────────────────────────────────┐  │
│  │  User                               │  │
│  │  • id (String, PK)                 │  │
│  │  • email (String, unique)          │  │
│  │  • name (String)                   │  │
│  │  • password (String)               │  │
│  │  • createdAt (DateTime)            │  │
│  │  • updatedAt (DateTime)            │  │
│  └─────────────────────────────────────┘  │
│  ┌─────────────────────────────────────┐  │
│  │  Post                               │  │
│  │  • id (String, PK)                 │  │
│  │  • title (String)                  │  │
│  │  • content (String?)               │  │
│  │  • published (Boolean)             │  │
│  │  • authorId (String, FK)           │  │
│  │  • createdAt (DateTime)            │  │
│  │  • updatedAt (DateTime)            │  │
│  └─────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## Data Flow

```
┌──────────┐     ┌────────────┐     ┌──────────────┐     ┌──────────┐
│ Browser  │────▶│ Next.js    │────▶│ API Route    │────▶│ Prisma   │
│          │     │ App Router │     │              │     │ Client   │
│          │     │            │     │ • handler    │     │          │
│          │     │ • page.tsx │     │ • validate   │     │          │
└──────────┘     └────────────┘     └──────────────┘     └──────────┘
       │                  │                      │                │
       │                  │                      │                ▼
       │                  │                      │         ┌──────────┐
       │                  │                      │         │ PostgreSQL│
       │                  │                      │         │          │
       │                  │                      │         │  • Users │
       │                  │                      │         │  • Posts │
       │                  │                      │         └──────────┘
       │                  │                      │                │
       └──────────────────┼──────────────────────┼────────────────┘
                         │                      │
                         ▼                      ▼
                 ┌──────────────┐      ┌──────────────┐
                 │  React UI    │      │   Database   │
                 │  Components  │      │   Records    │
                 └──────────────┘      └──────────────┘
```

---

## File Dependencies

```
┌─────────────────────────────────────────────────────────┐
│                   Root Files                             │
├─────────────────────────────────────────────────────────┤
│ package.json ───────────────┐                           │
│                              ▼                           │
│ next.config.mjs ───────────┐│                           │
│ tailwind.config.ts ────────┘│                           │
│ tsconfig.json ──────────────┘                           │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                 src/app/                                │
├─────────────────────────────────────────────────────────┤
│ layout.tsx ──────────────────┐                         │
│                               ▼                         │
│ page.tsx ─────────────────────┼──────────────┐         │
│                                │              │         │
│                                ▼              ▼         │
│                         ┌─────────────┐  ┌──────────┐  │
│                         │ components/ │  │  lib/    │  │
│                         │             │  │          │  │
│                         │ • ui/        │  │ • prisma │◀─┘
│                         │ • layout/    │  │ • utils  │
│                         │ • features/  │  │          │
│                         └─────────────┘  └──────────┘
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│               prisma/schema.prisma                      │
├─────────────────────────────────────────────────────────┤
│  • Defines User, Post models                           │
│  • Configures PostgreSQL                               │
│  • Generates TypeScript types                          │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│         Generated: node_modules/.prisma                │
├─────────────────────────────────────────────────────────┤
│  • prisma.ts (type-safe client)                        │
│  • index.d.ts (TypeScript definitions)                 │
└─────────────────────────────────────────────────────────┘
```

---

## Technology Stack Graph

```
                    ┌─────────────────┐
                    │   Next.js 15    │
                    │   (Framework)   │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌─────────┐   ┌─────────┐   ┌─────────┐
        │ Type-   │   │  App    │   │ Server  │
        │ Script  │   │ Router  │   │  Components│
        └─────────┘   └─────────┘   └─────────┘
              │              │              │
              └──────────────┼──────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   Tailwind CSS  │
                    │   (Styling)     │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌─────────┐   ┌─────────┐   ┌─────────┐
        │  CSS    │   │ Utility │   │  Dark   │
        │  Base   │   │ Classes │   │  Mode   │
        └─────────┘   └─────────┘   └─────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    shadcn/ui    │
                    │  (Components)   │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌─────────┐   ┌─────────┐   ┌─────────┐
        │ Button  │   │  Card   │   │  Form   │
        │ Input   │   │ Dialog  │   │  etc... │
        └─────────┘   └─────────┘   └─────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   Lucide React  │
                    │    (Icons)      │
                    └─────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    Prisma       │
                    │    (ORM)        │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  PostgreSQL     │
                    │  (Database)     │
                    └─────────────────┘
```

---

## Command Map

```
┌────────────────────────────────────────────────────────────┐
│                    Common Commands                         │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Development                                              │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ npm run dev          ▶ Start dev server             │ │
│  │ npm run build        ▶ Production build             │ │
│  │ npm run start        ▶ Start production             │ │
│  │ npm run lint         ▶ ESLint check                 │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Database                                                 │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ npx prisma studio       ▶ Database GUI              │ │
│  │ npx prisma db push      ▶ Push schema               │ │
│  │ npx prisma migrate dev  ▶ Create migration          │ │
│  │ npx prisma db seed      ▶ Seed data                 │ │
│  │ npx prisma generate     ▶ Generate client           │ │
│  │ npx prisma validate     ▶ Validate schema           │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Components                                               │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ npx shadcn@latest add [name] ▶ Add component       │ │
│  │ npx shadcn@latest init     ▶ Initialize            │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
│  Docker                                                   │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ docker-compose up -d      ▶ Start PostgreSQL        │ │
│  │ docker-compose down       ▶ Stop PostgreSQL         │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## Decision Tree

```
Need to build something?
│
├─► Is it a UI component?
│   └─► Use shadcn/ui or custom in src/components/
│
├─► Is it an API endpoint?
│   └─► Create file in app/api/[resource]/route.ts
│
├─► Need to modify data?
│   └─► Update prisma/schema.prisma, then:
│       • npx prisma generate
│       • npx prisma db push (dev)
│       • npx prisma migrate dev (prod)
│
├─► Need database access?
│   └─► Use prisma client from src/lib/prisma.ts
│
├─► Need icons?
│   └─► Import from 'lucide-react'
│
├─► Need styling?
│   └─► Use Tailwind classes
│       • cn() utility for conditional classes
│
└─► Need authentication?
    └─► Install next-auth, create app/api/auth/ route
```

---

## Quick Reference

```
📁 Project Root
│
├── 📄 Documentation
│   ├── WORKFLOW-INDEX.md       # Start here
│   ├── nextjs-workflow.md      # Full guide
│   ├── API-ROUTES-GUIDE.md     # API patterns
│   ├── SETUP-README.md         # Cheatsheet
│   └── SUMMARY.md              # Overview
│
├── 🛠️ Setup Tools
│   ├── setup-agent.js          # Interactive wizard
│   ├── setup-nextjs.sh         # Bash script
│   ├── verify-setup.sh         # Linux/Mac check
│   └── verify-setup.bat        # Windows check
│
├── 🐳 Docker
│   └── docker-compose.yml      # PostgreSQL
│
├── 📦 Configuration
│   ├── .env                    # Your secrets
│   ├── .env.example            # Template
│   ├── .env.docker             # Docker config
│   ├── tailwind.config.ts      # Tailwind
│   ├── next.config.mjs         # Next.js
│   └── tsconfig.json           # TypeScript
│
└── 📂 Source Code
    └── src/
        ├── app/                # Pages & layouts
        ├── components/         # UI components
        ├── lib/                # Utilities & db
        └── types/              # TypeScript types
```

---

**Use this diagram as a visual guide to understanding the architecture and workflow!**
