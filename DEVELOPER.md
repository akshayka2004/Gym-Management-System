# Developer Guide - Gym Manager

Quick reference for developers working on this project.

## Getting Started

### First Time Setup
```bash
# Install dependencies
pnpm install

# Setup environment
cp .env.example .env.local

# Setup database
pnpm prisma migrate dev
pnpm prisma db seed

# Start development
pnpm dev
```

### Common Commands

```bash
# Development
pnpm dev                          # Start dev server (http://localhost:3000)
pnpm build                        # Build for production
pnpm start                        # Start production server

# Database
pnpm prisma migrate dev           # Create and run migration
pnpm prisma studio               # Open Prisma Studio (GUI for DB)
pnpm prisma db seed              # Run seed script
pnpm prisma migrate reset         # Reset database (DELETE DATA!)

# Testing
pnpm test                         # Run tests
pnpm test:watch                   # Run tests in watch mode
pnpm test -- --coverage          # Run with coverage

# Code Quality
pnpm lint                         # Run ESLint
```

## Architecture

### Request Flow

```
Client Request
  ↓
Next.js App Router
  ↓
API Route (/api/*)
  ↓
Middleware (Auth Check)
  ↓
Service Layer (Business Logic)
  ↓
Prisma Client
  ↓
PostgreSQL Database
```

### Authentication Flow

```
1. User submits login form
2. POST /api/auth/login
3. Verify email & password
4. Generate JWT token
5. Set auth cookie
6. Store token in localStorage
7. Redirect to dashboard
8. Include token in all API requests via Authorization header
```

## Code Structure

### Adding a New Feature

#### 1. Create Database Schema
```typescript
// prisma/schema.prisma
model NewFeature {
  id      String   @id @default(cuid())
  name    String
  user    User     @relation(fields: [userId], references: [id])
  userId  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

#### 2. Run Migration
```bash
pnpm prisma migrate dev --name add_new_feature
```

#### 3. Create Service
```typescript
// lib/services/newfeature.service.ts
import prisma from '@/lib/prisma';

export class NewFeatureService {
  static async create(data: NewFeatureInput) {
    return prisma.newFeature.create({ data });
  }

  static async list() {
    return prisma.newFeature.findMany();
  }
}
```

#### 4. Create Validation Schema
```typescript
// lib/validations.ts
export const newFeatureSchema = z.object({
  name: z.string().min(1),
});

export type NewFeatureInput = z.infer<typeof newFeatureSchema>;
```

#### 5. Create API Routes
```typescript
// app/api/features/route.ts
import { withAuth } from '@/lib/middleware';
import { NewFeatureService } from '@/lib/services/newfeature.service';

async function GET(req: NextRequest) {
  const features = await NewFeatureService.list();
  return ApiResponse.success(features);
}

export const getFeatures = withAuth(GET);
```

#### 6. Create UI Components
```typescript
// app/features/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';

export default function FeaturesPage() {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/features', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(d => setFeatures(d.data));
  }, []);

  return (
    <DashboardLayout>
      {/* Your UI here */}
    </DashboardLayout>
  );
}
```

## Key Patterns

### Service Layer Pattern
```typescript
// All business logic goes in services
export class MemberService {
  static async createMember(data: MemberInput) {
    // Validation
    if (!data.firstName) throw new Error('Invalid input');
    
    // Business logic
    const member = await prisma.member.create({ data });
    
    // Return response
    return member;
  }
}
```

### API Response Pattern
```typescript
// Consistent API responses
async function GET(req: NextRequest) {
  try {
    const data = await SomeService.list();
    return ApiResponse.success(data);
  } catch (error) {
    return ApiResponse.error('Failed to fetch', 500);
  }
}
```

### Component Pattern
```typescript
// Client components for interactivity
'use client';

import { useState, useEffect } from 'react';

export default function MyComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data
  }, []);

  if (loading) return <div>Loading...</div>;
  
  return <div>{/* Render */}</div>;
}
```

## Database Operations

### Query Examples

```typescript
// Find single record
const member = await prisma.member.findUnique({
  where: { id: memberId }
});

// Find many records
const members = await prisma.member.findMany({
  where: { isActive: true },
  orderBy: { createdAt: 'desc' }
});

// Create record
const member = await prisma.member.create({
  data: { firstName, lastName, phone }
});

// Update record
const member = await prisma.member.update({
  where: { id: memberId },
  data: { firstName: 'Updated' }
});

// Delete record (soft delete recommended)
const member = await prisma.member.update({
  where: { id: memberId },
  data: { isActive: false }
});

// Aggregate
const count = await prisma.member.count({
  where: { isActive: true }
});

// With relations
const member = await prisma.member.findUnique({
  where: { id: memberId },
  include: {
    memberships: { include: { plan: true } },
    payments: { take: 10 }
  }
});
```

### Common Queries

```typescript
// Get active members
const activeMembers = await MemberService.listMembers({ isActive: true });

// Get member's current membership
const status = await MembershipService.getMembershipStatus(memberId);

// Get today's attendance
const today = await AttendanceService.getGymAttendanceToday();

// Get payments for date range
const payments = await PaymentService.getDailyPayments(new Date());

// Get expiring memberships
const expiring = await MembershipService.getExpiringMemberships(7);
```

## Error Handling

### API Errors
```typescript
// Always return consistent error responses
if (!member) {
  return ApiResponse.notFound();
}

if (user.role !== 'ADMIN') {
  return ApiResponse.forbidden();
}

try {
  // Operation
} catch (error) {
  console.error('[v0] Operation error:', error);
  return ApiResponse.error('Operation failed', 500);
}
```

### Client-side Errors
```typescript
try {
  const res = await fetch('/api/endpoint', {
    headers: { Authorization: `Bearer ${token}` }
  });
  
  if (!res.ok) {
    toast.error('Operation failed');
    return;
  }
  
  const data = await res.json();
  // Use data
} catch (error) {
  console.error('[v0] Fetch error:', error);
  toast.error('Network error');
}
```

## Debugging

### Debug Logging
```typescript
// Use [v0] prefix for identification
console.log('[v0] Member data:', member);
console.error('[v0] API error:', error);
```

### Prisma Debugging
```bash
# Enable Prisma debug mode
export DEBUG="prisma:*"
pnpm dev
```

### Database Inspection
```bash
# Open Prisma Studio GUI
pnpm prisma studio

# Direct database access
docker-compose exec postgres psql -U gymadmin -d gym_db
```

## Performance Tips

### Database
- Use `.include()` or `.select()` to fetch only needed fields
- Index frequently queried columns (already done in schema)
- Use `take()` for pagination instead of fetching all
- Avoid N+1 queries with proper relations

### Frontend
- Use `dynamic()` for code splitting
- Lazy load components
- Memoize expensive computations
- Implement pagination for large lists

### API
- Cache responses when appropriate
- Use proper HTTP methods
- Implement rate limiting
- Compress responses

## Security Checklist

- [ ] All API endpoints protected with `withAuth()`
- [ ] Admin endpoints use `withAdminAuth()`
- [ ] Input validated with Zod schemas
- [ ] Sensitive data not logged
- [ ] CORS properly configured
- [ ] SQL injection prevented (using Prisma)
- [ ] XSS prevented (using React)
- [ ] CSRF tokens used if needed
- [ ] Environment variables not committed
- [ ] Passwords hashed with bcrypt

## Testing

### Service Tests
```typescript
describe('MemberService', () => {
  it('should create a member', async () => {
    const member = await MemberService.createMember({
      firstName: 'John',
      lastName: 'Doe',
      phone: '9876543210'
    });
    expect(member).toHaveProperty('id');
  });
});
```

### API Tests
```typescript
describe('Members API', () => {
  it('should fetch members', async () => {
    const res = await fetch('/api/members', {
      headers: { Authorization: `Bearer ${token}` }
    });
    expect(res.status).toBe(200);
  });
});
```

## Git Workflow

```bash
# Feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push and create PR
git push origin feature/new-feature

# Merge after review
git checkout main
git pull origin main
git merge feature/new-feature
git push origin main
```

## Useful Resources

- **Prisma Docs**: https://www.prisma.io/docs
- **Next.js Docs**: https://nextjs.org/docs
- **TypeScript Docs**: https://www.typescriptlang.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Zod Validation**: https://zod.dev

## Common Issues

### "Cannot find module '@/lib/...'"
- Check path alias in `tsconfig.json`
- Ensure file exists and is in correct directory

### Database migration conflicts
```bash
# Resolve by resetting (development only)
pnpm prisma migrate reset
```

### Token expired during development
```typescript
// Extend token expiry in lib/auth.ts during development
const JWT_EXPIRY = process.env.NODE_ENV === 'development' ? '30d' : '7d';
```

### Port 3000 already in use
```bash
# Use different port
PORT=3001 pnpm dev
```

## Contact & Support

- Issues: Create GitHub Issue
- Discussions: Use GitHub Discussions
- Code Review: Create Pull Request
