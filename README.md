# 🚀 Next.js Full-Stack Workflow

**Workflow lengkap untuk membuat website modern dengan Next.js, Tailwind CSS, shadcn/ui, Prisma & PostgreSQL**

---

## 📖 Bahasa Indonesia

[🇮🇩 Lihat dokumentasi dalam Bahasa Indonesia](#-docs-id)

---

## 🇮🇩 Dokumentasi Bahasa Indonesia

### 📚 Panduan Lengkap

File berikut tersedia dalam bahasa Indonesia:

1. **[README-ID.md](README-ID.md)** - Panduan lengkap dan detail
2. **[WORKFLOW-ID.md](WORKFLOW-ID.md)** - Arsitektur dan diagram alur kerja
3. **[SETUP-ID.md](SETUP-ID.md)** - Instalasi langkah demi langkah

### 🎯 Quick Start (3 Metode)

#### **Metode 1: Setup Agent Interaktif (Rekomendasi)**
```bash
# Install dependencies yang dibutuhkan
npm install inquirer chalk

# Jalankan wizard
node setup-agent.js
```

#### **Metode 2: Bash Script (Paling Cepat)**
```bash
# Buat executable
chmod +x setup-nextjs.sh

# Buat project dengan nama
./setup-nextjs.sh my-awesome-app

# Atau tanpa argumen (akan ditanyakan)
./setup-nextjs.sh
```

#### **Metode 3: Manual**
Buka file `nextjs-workflow.md` untuk panduan manual lengkap.

---

## 📦 Stack Teknologi

### 🎨 Frontend
- ✅ **Next.js 15** - Framework React terbaru dengan App Router
- ✅ **TypeScript** - Type-safe development
- ✅ **Tailwind CSS** - Styling utility-first
- ✅ **shadcn/ui** - Komponen UI yang cantik dan aksesibel
- ✅ **Lucide React** - Library ikon konsisten

### 🔧 Backend & Database
- ✅ **Prisma ORM** - Database client type-safe
- ✅ **PostgreSQL** - Database production-grade
- ✅ **API Routes** - RESTful endpoints bawaan Next.js

### 🛠️ Development Tools
- ✅ **ESLint** - Code quality
- ✅ **Pre-configured** - 10 komponen shadcn/ui
- ✅ **Sample pages** - Homepage & Dashboard
- ✅ **Docker setup** - PostgreSQL mudah dijalankan

---

## 🗂️ Struktur Project

```
my-app/
├── src/
│   ├── app/              # App Router (pages)
│   │   ├── (auth)/       # Halaman auth (opsional)
│   │   ├── (dashboard)/  # Halaman dashboard
│   │   ├── api/          # API endpoints
│   │   ├── globals.css   # Styles & Tailwind
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Homepage
│   ├── components/
│   │   ├── layout/       # Header, Footer
│   │   ├── ui/           # 10+ shadcn/ui components
│   │   └── features/     # Komponen custom
│   ├── lib/
│   │   ├── db/
│   │   │   └── prisma.ts # Prisma client
│   │   ├── utils.ts      # Utility functions
│   │   └── auth/         # Auth config (opsional)
│   └── types/            # TypeScript types
├── prisma/
│   ├── schema.prisma     # Database schema
│   ├── seed.ts           # Sample data
│   └── migrations/       # Migration history
├── .env                  # Environment variables
├── docker-compose.yml    # PostgreSQL Docker
└── package.json          # Dependencies
```

---

## 🚀 Quick Start

### 1️⃣ Setup Project

```bash
# Pilih salah satu metode:

# A. Interactive Agent (disarankan)
npm install inquirer chalk
node setup-agent.js

# B. Bash Script
chmod +x setup-nextjs.sh
./setup-nextjs.sh my-project

# C. Manual
# Baca nextjs-workflow.md
```

### 2️⃣ Setup Database

#### Opsi A: Docker (Paling Mudah)
```bash
# Start PostgreSQL
docker-compose up -d

# Update .env dengan:
DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/myapp?schema=public"
```

#### Opsi B: PostgreSQL Local
```bash
# Create database
createdb myapp

# Atau dengan psql:
psql -U postgres -c "CREATE DATABASE myapp;"
```

#### Opsi C: Cloud (Neon, Supabase, Railway)
- Buat database di provider pilihanmu
- Copy connection string
- Update `.env` dengan connection string

### 3️⃣ Push Schema ke Database

```bash
npx prisma db push
```

### 4️⃣ Seed Data (Opsional)

```bash
npx prisma db seed
```

Data sample yang dibuat:
- 2 user: `john@example.com`, `jane@example.com`
- 2 post contoh

### 5️⃣ Jalankan Dev Server

```bash
npm run dev
```

Buka http://localhost:3000 di browser!

---

## 🔧 Commands Penting

### Development
```bash
npm run dev           # Start dev server (localhost:3000)
npm run build         # Build untuk production
npm run start         # Start production server
npm run lint          # ESLint check
```

### Database
```bash
npx prisma studio           # GUI database (localhost:5555)
npx prisma db push          # Push schema ke DB
npx prisma migrate dev      # Buat & run migration
npx prisma db seed          # Seed data sample
npx prisma db reset         # Reset database
npx prisma generate         # Generate Prisma Client
npx prisma validate         # Validate schema
```

### Components
```bash
npx shadcn@latest add [nama-komponen]
# Contoh:
npx shadcn@latest add table
npx shadcn@latest add alert
npx shadcn@latest add navigation-menu
```

Browse semua komponen: https://ui.shadcn.com/docs/components

---

## 📚 Dokumentasi File

| File | Deskripsi |
|------|-----------|
| `README-ID.md` | **Dokumentasi lengkap** dalam Bahasa Indonesia (mulai di sini!) |
| `WORKFLOW-ID.md` | Diagram arsitektur & alur kerja visual |
| `SETUP-ID.md` | Cheatsheet commands & troubleshooting |
| `nextjs-workflow.md` | Panduan setup detail (English) |
| `API-ROUTES-GUIDE.md` | Pattern untuk membuat API endpoints |
| `SETUP-README.md` | Quick reference commands |
| `SUMMARY.md` | Overview singkat workflow |

---

## 🎯 Fitur yang Tersedia

### ✅ Frontend
- Layout responsif dengan Header & Footer
- Hero section dengan ikon Lucide
- Dashboard dengan statistik
- 10+ komponen shadcn/ui siap pakai
- Dark mode support (built-in shadcn/ui)
- Mobile responsive (Tailwind)

### ✅ Backend
- Prisma ORM terkonfigurasi
- Koneksi PostgreSQL siap
- Model User & Post
- Contoh API routes (GET, POST)
- Type-safe database access
- Siap untuk authentication

### ✅ Database
- Schema awal: User, Post
- Seed script dengan data contoh
- Migration support
- Prisma Studio integration

---

## 🏗️ Membangun Fitur Baru

### 1️⃣ Tambah Komponen UI

```bash
cd my-app
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add table
```

### 2️⃣ Buat API Endpoint

```typescript
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const users = await prisma.user.findMany()
  return NextResponse.json({ success: true, data: users })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const user = await prisma.user.create({ data: body })
  return NextResponse.json({ success: true, data: user }, { status: 201 })
}
```

Lihat `API-ROUTES-GUIDE.md` untuk contoh lengkap CRUD, auth, validation, dll.

### 3️⃣ Update Database Schema

```prisma
// prisma/schema.prisma
model Product {
  id        String   @id @default(cuid())
  name      String
  price     Float
  createdAt DateTime @default(now())
}
```

```bash
# Generate client & push schema
npx prisma generate
npx prisma db push
```

### 4️⃣ Tambah Authentication

```bash
npm install next-auth@beta bcrypt
npx shadcn@latest add card
```

Buat `app/api/auth/[...nextauth]/route.ts` (lihat `API-ROUTES-GUIDE.md`)

---

## 🐳 Docker PostgreSQL

### Start Database
```bash
docker-compose up -d
```

### Stop Database
```bash
docker-compose down
```

### Reset Database
```bash
docker-compose down -v  # Hapus volumes
docker-compose up -d    # Start ulang
npx prisma db push
```

---

## 🚀 Deployment

### Vercel (Paling Mudah)

1. **Push ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import di Vercel**
   - Login ke vercel.com
   - Click "New Project"
   - Import dari GitHub repository
   - Environment variables:
     ```
     DATABASE_URL=your_postgres_connection_string
     NEXTAUTH_SECRET=random_secret_key (jika pakai auth)
     ```

3. **Deploy!** 🎉

**Build command**: `npm run build`
**Output directory**: `.next`

### Railway / Render

1. Connect GitHub repository
2. Add PostgreSQL database service
3. Set environment variables (DATABASE_URL)
4. Deploy!

**Catatan**: Pastikan `npx prisma generate` dan `npx prisma db push` berjalan di build phase.

---

## 🆘 Troubleshooting

### "prisma: command not found"
```bash
npm install -D prisma
npx prisma generate
```

### "Database connection error"
1. Cek PostgreSQL berjalan: `docker ps` atau `pg_isready`
2. Verify `DATABASE_URL` di `.env`
3. Pastikan database exists: `psql -U postgres -l`
4. Push schema: `npx prisma db push`

### "Port 3000 already in use"
```bash
# Ganti port
PORT=3001 npm run dev

# Atau kill process di port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

### "shadcn components not found"
```bash
npx shadcn@latest add [component-name]
# Atau re-initialize
npx shadcn@latest init
```

### "Module not found: Can't resolve 'lucide-react'"
```bash
npm install lucide-react
```

### "Cannot find module '@prisma/client'"
```bash
npm install @prisma/client
npx prisma generate
```

---

## 📊 Project Templates yang Tersedia

Setelah setup, kamu sudah punya:

1. **Homepage** (`src/app/page.tsx`)
   - Hero section dengan CTA buttons
   - Feature cards dengan ikon Lucide
   - Fully responsive

2. **Dashboard** (`app/dashboard/page.tsx`)
   - Statistik cards (users, posts, dll)
   - Recent activity section
   - Quick actions
   - Server-side data fetching dengan Prisma

3. **Layout Components**
   - `SiteHeader` - Navigation dengan logo & menu
   - `SiteFooter` - Footer dengan attribution

4. **API Examples**
   - `app/api/users/route.ts` - GET all, POST create
   - `app/api/users/[id]/route.ts` - GET by ID, PATCH, DELETE

---

## 🎨 Kustomisasi

### Ubah Theme shadcn/ui

Edit `components.json` di root project:

```json
{
  "style": "default",
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "slate"  // Ganti: zinc, neutral, stone, etc.
  }
}
```

### Ubah Font

Edit `src/app/layout.tsx`:

```tsx
import { Inter } from 'next/font/google'
// Ganti Inter dengan:
// - Roboto
// - Open Sans
// - Poppins
// - Montserrat
```

### Tambah komponen UI

```bash
npx shadcn@latest add [komponen]
```

Komponen yang sering digunakan:
- `table` - untuk data tables
- `form` + `input` + `button` - untuk forms
- `dialog` - untuk modals
- `dropdown-menu` - untuk dropdowns
- `toast` - untuk notifications
- `pagination` - untuk navigasi halaman
- `avatar` - untuk user avatars
- `tabs` - untuk tabbed content

---

## 📈 Performance Tips

### 1. Gunakan `unstable_cache` untuk data yang jarang berubah

```typescript
import { unstable_cache } from 'next/cache'

const getUsers = unstable_cache(
  async () => prisma.user.findMany(),
  ['users'],
  { revalidate: 60 } // Cache 60 detik
)
```

### 2. Select only needed fields

```typescript
// ❌ Jangan
const users = await prisma.user.findMany()

// ✅ Baik
const users = await prisma.user.findMany({
  select: {
    id: true,
    email: true,
    name: true,
    // exclude: password, updatedAt, dll
  },
})
```

### 3. Gunakan `Promise.all` untuk parallel queries

```typescript
const [users, posts] = await Promise.all([
  prisma.user.findMany(),
  prisma.post.findMany(),
])
```

### 4. Optimize images dengan Next.js Image

```tsx
import Image from 'next/image'

<Image
  src="/avatar.jpg"
  alt="User avatar"
  width={100}
  height={100}
  priority // jika di above-the-fold
/>
```

---

## 🔐 Authentication Options

### Option 1: NextAuth.js (Recommended)

```bash
npm install next-auth@beta bcrypt
```

Lihat contoh lengkap di `API-ROUTES-GUIDE.md`.

### Option 2: Clerk

```bash
npm install @clerk/nextjs
```

```tsx
import { ClerkProvider } from '@clerk/nextjs'

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>{children}</ClerkProvider>
  )
}
```

### Option 3: Auth0

```bash
npm install @auth0/nextjs-auth0
```

---

## 🧪 Testing

### Install Testing Libraries

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @vitejs/plugin-react
```

### Contoh Test

```typescript
// __tests__/button.test.tsx
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

test('renders button with text', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByRole('button')).toHaveTextContent('Click me')
})
```

---

## 🤝 Contributing

Kontribusi sangat terbuka! Silakan:

1. **Fork** repository ini
2. **Create branch** baru (`git checkout -b feature/amazing-feature`)
3. **Commit** perubahan (`git commit -m 'Add amazing feature'`)
4. **Push** ke branch (`git push origin feature/amazing-feature`)
5. **Open Pull Request**

### Code Style

- Gunakan TypeScript strict mode
- Follow ESLint rules (auto-formatted dengan `npm run lint --fix`)
- Komit dengan pesan yang jelas
- Update dokumentasi jika perlu

---

## 📄 License

MIT License - lihat file [LICENSE](LICENSE) untuk detail.

---

## 🙏 Credits

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful components
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Prisma](https://www.prisma.io/) - Database ORM
- [Lucide](https://lucide.dev/) - Icon library
- [Vercel](https://vercel.com/) - Deployment platform

---

## 📞 Support

- **Baca dokumentasi**: Lihat file `README-ID.md` untuk panduan lengkap
- **Troubleshooting**: Cek `SETUP-ID.md` untuk solusi umum
- **API Guide**: `API-ROUTES-GUIDE.md` untuk patterns API
- **Diagram**: `WORKFLOW-ID.md` untuk arsitektur visual

---

## 🌟 Star History

Jika workflow ini membantu kamu, berikan bintang ⭐ di GitHub!

---

**Siap membangun aplikasi modern dengan stack terbaik?** 🚀

Mulai dengan:
```bash
node setup-agent.js
```

Atau baca `README-ID.md` untuk panduan manual.

---

*Dibuat dengan ❤️ untuk developer Indonesia*

---

## 📚 Docs (Indonesia)

### [Lanjutkan Membaca README-ID.md](README-ID.md)

Pembahasan lengkap tentang:
- ✅ Instalasi detail
- ✅ Struktur project
- ✅ API development
- ✅ Authentication
- ✅ Deployment
- ✅ Best practices
- ✅ Troubleshooting

---

**Version**: 1.0.0
**Last Updated**: April 2025
**Compatible**: Next.js 15, Node.js 18+
