# Quick Start - 5 Minutes to Running

## Prerequisites
- Node.js 18+ installed
- PostgreSQL 14+ running (or Supabase account)
- pnpm installed (`npm install -g pnpm`)

## Step 1: Clone & Install (2 min)
```bash
git clone <repo-url>
cd gym-manager
pnpm install
```

## Step 2: Configure Database (1 min)
```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local and set DATABASE_URL
# Option A: Local PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/gym_db"

# Option B: Supabase
DATABASE_URL="postgresql://user:password@your-project.supabase.co:5432/postgres?schema=public"
```

## Step 3: Setup Database (1.5 min)
```bash
# Run migrations
pnpm prisma migrate dev

# Seed with sample data (optional but recommended)
pnpm prisma db seed
```

## Step 4: Start Server (30 sec)
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Login
**Email:** `admin@gym.com`
**Password:** `admin@123`

---

## What You Can Do Now

✅ View dashboard with metrics
✅ Add members
✅ Record check-ins
✅ Track payments
✅ View attendance

---

## Docker Alternative (Even Faster)

If Docker is installed:
```bash
docker-compose up -d
```

App will be ready at http://localhost:3000 in 30 seconds.

---

## Troubleshooting

### Database Connection Error
```bash
# Check DATABASE_URL format
echo $DATABASE_URL

# Ensure PostgreSQL is running
# If using docker-compose, it should start automatically
docker-compose ps
```

### Port 3000 Already in Use
```bash
# Use different port
PORT=3001 pnpm dev
```

### Migrations Failed
```bash
# Reset database (WARNING: deletes all data)
pnpm prisma migrate reset
```

### Reset to Fresh State
```bash
# 1. Delete migrations
rm -rf prisma/migrations

# 2. Reset database
pnpm prisma migrate reset

# 3. Create fresh migration
pnpm prisma migrate dev --name init
```

---

## Next Steps

1. **Explore the dashboard** - Check out real-time metrics
2. **Add a member** - Test the quick workflow
3. **Record a check-in** - Try the attendance system
4. **Record a payment** - Test payment tracking
5. **Review code** - Check service layer patterns

---

## Customization

### Change Admin Password
```bash
# Connect to database
pnpm prisma studio

# Find admin user record
# Update passwordHash manually (or write migration)
```

### Add WhatsApp Notifications
See `SETUP.md` WhatsApp Integration section

### Deploy to Production
See `SETUP.md` Deployment section

---

## Documentation
- **Full Setup**: `SETUP.md`
- **Developer Guide**: `DEVELOPER.md`
- **Architecture**: `README.md`
- **Build Summary**: `BUILD_SUMMARY.md`

---

## Common Commands

```bash
# Development
pnpm dev              # Start server
pnpm build            # Build for production
pnpm start            # Run production build

# Database
pnpm prisma studio   # Open GUI for database
pnpm prisma db seed  # Run seed script
pnpm prisma migrate reset  # Reset DB (dev only)

# Testing
pnpm test            # Run tests
```

---

## Architecture at a Glance

```
Login → Dashboard (real-time metrics)
         ↓
    Choose Module:
    - Members (list, add, detail, edit)
    - Attendance (QR/manual check-in)
    - Payments (record, view history)
    - Dashboard (analytics)
```

---

## Key Files to Know

- `app/page.tsx` - Root page (redirects to login/dashboard)
- `app/api/auth/login/route.ts` - Login endpoint
- `lib/services/*.ts` - All business logic
- `lib/prisma.ts` - Database client
- `prisma/schema.prisma` - Database schema

---

## Demo Flow

1. **Login** with `admin@gym.com` / `admin@123`
2. **View Dashboard** - See metrics
3. **Add Member** - Click "Members" → "Add"
   - Name: "John Doe"
   - Phone: "9876543210"
4. **Record Check-in** - Click "Check-in"
   - Use newly created member's ID
5. **Record Payment** - Click "Members" → select member → Add payment
6. **View Dashboard** - See updated metrics

---

## What's Included

✅ Complete API (20+ endpoints)
✅ Mobile-first UI
✅ Database with 10 tables
✅ Authentication & authorization
✅ Business logic services
✅ Production deployment files
✅ Comprehensive documentation
✅ Sample data
✅ Test infrastructure

---

## Support

- Code patterns → `DEVELOPER.md`
- Setup issues → `SETUP.md`
- Architecture → `README.md`
- Full documentation → All `.md` files

---

## You're All Set! 🚀

Your gym management system is running. Start using it by logging in and adding members.

Happy managing! 💪
