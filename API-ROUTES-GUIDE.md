# API Routes Guide

This guide covers creating RESTful API routes in your Next.js application with Prisma.

## 📁 API Route Structure

```
app/api/
├── users/
│   ├── route.ts          # GET all users, POST new user
│   └── [id]/
│       ├── route.ts      # GET user by ID, PATCH, DELETE
├── posts/
│   ├── route.ts          # GET all posts, POST new post
│   └── [id]/
│       └── route.ts      # GET post by ID, PATCH, DELETE
├── auth/
│   └── [...nextauth]/
│       └── route.ts      # NextAuth.js
└── health/
    └── route.ts          # Health check endpoint
```

---

## 🎯 Standard CRUD Pattern

### 1. GET All Resources

`app/api/users/route.ts`:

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
        updatedAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(
      { success: true, data: users },
      { status: 200 }
    )
  } catch (error) {
    console.error('GET /api/users error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}
```

### 2. POST Create Resource

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validation
    if (!body.email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      )
    }

    // Check for existing user
    const existing = await prisma.user.findUnique({
      where: { email: body.email },
    })

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'User already exists' },
        { status: 409 }
      )
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        email: body.email,
        name: body.name,
        password: body.password, // ⚠️ Always hash in production!
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    })

    return NextResponse.json(
      { success: true, data: user },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/users error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
```

---

## 🔍 Single Resource Endpoints

### GET by ID with Relations

`app/api/users/[id]/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        posts: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { success: true, data: user },
      { status: 200 }
    )
  } catch (error) {
    console.error('GET /api/users/[id] error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user' },
      { status: 500 }
    )
  }
}
```

### PATCH Update Resource

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    // Prevent updating sensitive fields
    const { password, email, ...updateData } = body

    const user = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        email: true,
        name: true,
        updatedAt: true,
      },
    })

    return NextResponse.json(
      { success: true, data: user },
      { status: 200 }
    )
  } catch (error) {
    console.error('PATCH /api/users/[id] error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update user' },
      { status: 500 }
    )
  }
}
```

### DELETE Resource

```typescript
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await prisma.user.delete({
      where: { id },
    })

    return NextResponse.json(
      { success: true, message: 'User deleted' },
      { status: 200 }
    )
  } catch (error) {
    console.error('DELETE /api/users/[id] error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete user' },
      { status: 500 }
    )
  }
}
```

---

## 📊 Query Parameters & Filtering

### Support Pagination, Search, Sort

`app/api/posts/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const published = searchParams.get('published')

    const skip = (page - 1) * limit

    // Build where clause
    const where: any = {}

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (published !== null) {
      where.published = published === 'true'
    }

    // Fetch data
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.post.count({ where }),
    ])

    return NextResponse.json(
      {
        success: true,
        data: posts,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('GET /api/posts error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}
```

**Usage examples:**
```
GET /api/posts                       # All posts
GET /api/posts?page=2&limit=5       # Paginated
GET /api/posts?search=Next.js       # Search
GET /api/posts?published=true       # Filter by published
```

---

## 🔐 Protected Routes (Authentication)

### Using NextAuth.js Session

```typescript
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  // Get session
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    )
  }

  // Fetch user-specific data
  const userPosts = await prisma.post.findMany({
    where: {
      authorId: session.user.id,
    },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json(
    { success: true, data: userPosts },
    { status: 200 }
  )
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    )
  }

  const body = await request.json()

  const post = await prisma.post.create({
    data: {
      ...body,
      authorId: session.user.id,
    },
  })

  return NextResponse.json(
    { success: true, data: post },
    { status: 201 }
  )
}
```

---

## ⚡ Optimistic Updates Pattern

### 1. Create API Endpoint

```typescript
// app/api/posts/route.ts
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    )
  }

  const body = await request.json()

  const post = await prisma.post.create({
    data: {
      title: body.title,
      content: body.content,
      published: body.published ?? false,
      authorId: session.user.id,
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  })

  return NextResponse.json(
    { success: true, data: post },
    { status: 201 }
  )
}
```

### 2. Client-Side with React Query

```tsx
'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@/components/ui/sonner'

export function CreatePostButton() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  const createMutation = useMutation({
    mutationFn: async (postData: { title: string; content: string }) => {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      })

      if (!response.ok) {
        throw new Error('Failed to create post')
      }

      return response.json()
    },
    onMutate: async (newPost) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['posts'] })

      // Snapshot the previous value
      const previousPosts = queryClient.getQueryData(['posts'])

      // Optimistically add the new post
      const optimisticPost = {
        id: 'temp-' + Date.now(),
        ...newPost,
        published: false,
        author: {
          id: 'current-user',
          name: 'You',
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      queryClient.setQueryData(['posts'], (old: any) =>
        old ? [optimisticPost, ...old] : [optimisticPost]
      )

      toast.success('Creating post...')

      return { previousPosts }
    },
    onError: (err, newPost, context) => {
      // Rollback on error
      if (context?.previousPosts) {
        queryClient.setQueryData(['posts'], context.previousPosts)
      }
      toast.error('Failed to create post')
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })

  const handleCreate = () => {
    createMutation.mutate({
      title: 'New Post',
      content: 'Post content...',
    })
  }

  return <button onClick={handleCreate}>Create Post</button>
}
```

---

## 📝 Type-Safe API Routes (tRPC Alternative)

If you want type-safety without tRPC, use generics:

```typescript
// lib/api-response.ts
export type ApiResponse<T> = {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Usage
const response: ApiResponse<User[]> = {
  success: true,
  data: users,
}
```

---

## 🛡️ Input Validation with Zod

```typescript
import { z } from 'zod'

const createUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate
    const validatedData = createUserSchema.parse(body)

    // Use validatedData...
    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        password: hash(validatedData.password), // Hash it!
      },
    })

    return NextResponse.json(
      { success: true, data: user },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: error.errors,
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
```

---

## 🔄 File-Based Routing vs. Explicit Routes

### Current: Explicit route handlers (recommended by Next.js 15)
```typescript
// app/api/users/route.ts
export async function GET() {}
export async function POST() {}
```

### Alternative: Single handler with switch
```typescript
// app/api/users/route.ts
export async function handleRequest(
  request: NextRequest,
  { params }: { params: Promise<{ id?: string }> }
) {
  const { method } = request

  switch (method) {
    case 'GET':
      return handleGET(request, params)
    case 'POST':
      return handlePOST(request)
    default:
      return NextResponse.json(
        { success: false, error: 'Method not allowed' },
        { status: 405 }
      )
  }
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id?: string }> }) {
  return handleRequest(request, { params })
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id?: string }> }) {
  return handleRequest(request, { params })
}
```

---

## 🎯 RESTful Best Practices

1. ✅ **Use proper HTTP methods:**
   - GET: Read
   - POST: Create
   - PATCH/PUT: Update
   - DELETE: Delete

2. ✅ **Return appropriate status codes:**
   - 200: Success
   - 201: Created
   - 400: Bad request
   - 401: Unauthorized
   - 403: Forbidden
   - 404: Not found
   - 409: Conflict (duplicate)
   - 500: Server error

3. ✅ **Consistent response format:**
```json
{
  "success": true,
  "data": {},
  "error": null,
  "message": "Success"
}
```

4. ✅ **Paginate large datasets**
5. ✅ **Always validate input**
6. ✅ **Log errors server-side only**
7. ✅ **Use try-catch in all handlers**
8. ✅ **Never expose raw database errors**

---

## 🚀 Performance Tips

1. **Use `Promise.all()` for parallel queries:**
```typescript
const [users, posts] = await Promise.all([
  prisma.user.findMany(),
  prisma.post.findMany(),
])
```

2. **Select only needed fields:**
```typescript
prisma.user.findMany({
  select: {
    id: true,
    email: true,
    name: true,
    // Exclude password, updatedAt, etc.
  },
})
```

3. **Implement caching:**
```typescript
import { unstable_cache } from 'next/cache'

const getUsers = unstable_cache(
  async () => prisma.user.findMany(),
  ['users'],
  { revalidate: 60 } // Cache for 60 seconds
)
```

4. **Use streaming for large datasets:**
```typescript
const stream = prisma.user.findMany().stream()
```

---

## 📚 Example Complete API

See `app/api/` directory in your project for working examples:
- `users/route.ts` - CRUD operations
- `posts/route.ts` - With filtering & pagination
- `health/route.ts` - Simple health check

---

**Need more examples?** Check the complete project documentation in `nextjs-workflow.md`.
