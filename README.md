# Gym Manager - Production-Ready Gym Management System

A **professional, scalable, mobile-first gym management application** built with Next.js, Prisma, PostgreSQL, and TypeScript. Designed for real-world gym operations with member tracking, attendance management, billing, and WhatsApp notifications.

![Production Ready](https://img.shields.io/badge/status-production--ready-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Prisma](https://img.shields.io/badge/Prisma-5-blue)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [Database Schema](#database-schema)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [WhatsApp Integration](#whatsapp-integration)
- [Performance & Scaling](#performance--scaling)
- [Security](#security)
- [Troubleshooting](#troubleshooting)

---

## Features

### Core Functionality

✅ **Member Management**
- Add, edit, and manage gym members
- Track member activity and status
- Bulk operations support

✅ **Membership Plans & Lifecycle**
- Create flexible membership plans
- Automatic expiry tracking
- Renewal management
- Pro-rata billing support

✅ **Attendance Tracking**
- QR-code based check-in
- Manual check-in fallback
- Daily attendance reports
- Attendance analytics

✅ **Billing & Payments**
- Record multiple payment methods (Cash, UPI, Card)
- Payment receipts
- Due tracking
- Monthly/annual reports

✅ **Trainer Management**
- Add and manage trainers
- Assign trainers to members
- PT session tracking
- Trainer performance metrics

✅ **Notifications**
- WhatsApp membership expiry reminders
- Payment due notifications
- Configurable templates
- Notification logs

✅ **Dashboard**
- Real-time member count
- Today's attendance
- Daily payments
- Expired membership alerts

✅ **Mobile-First UI**
- Bottom navigation
- Touch-friendly buttons
- Optimized for <480px screens
- Zero-friction workflows

### Security & Enterprise Features

- JWT-based authentication
- Role-based access control (Admin/Staff)
- Password hashing with bcrypt
- Input validation with Zod
- SQL injection prevention
- CORS protection
- Production-ready error handling

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Backend** | Next.js API Routes, Node.js |
| **Database** | PostgreSQL 14+, Prisma ORM |
| **UI Framework** | Tailwind CSS 4, shadcn/ui |
| **Authentication** | JWT, bcryptjs |
| **Validation** | Zod |
| **API Client** | Axios |
| **Notifications** | WhatsApp Cloud API |
| **Containerization** | Docker, Docker Compose |
| **Testing** | Jest, React Testing Library |
| **Deployment** | Vercel, Docker, VPS |

---

## Project Structure

```
gym-manager/
├── app/                              # Next.js app router
│   ├── (auth)/login/                # Login page
│   ├── dashboard/                   # Dashboard
│   ├── members/                     # Members module
│   │   ├── page.tsx                # Members list
│   │   ├── add/                    # Add member
│   │   └── [memberId]/             # Member detail
│   ├── attendance/                 # Attendance tracking
│   ├── payments/                   # Payments
│   ├── api/                        # API routes
│   │   ├── auth/                  # Authentication
│   │   ├── members/               # Members API
│   │   ├── attendance/            # Attendance API
│   │   ├── payments/              # Payments API
│   │   ├── memberships/           # Memberships API
│   │   ├── trainers/              # Trainers API
│   │   ├── notifications/         # Notifications API
│   │   └── dashboard/             # Dashboard API
│   ├── globals.css                # Theme & styles
│   └── layout.tsx                 # Root layout
├── components/                     # Reusable components
│   ├── ui/                        # shadcn/ui components
│   ├── bottom-nav.tsx             # Bottom navigation
│   ├── dashboard-layout.tsx       # Dashboard layout
│   └── stat-card.tsx              # Stat card
├── lib/                           # Core utilities
│   ├── auth.ts                   # Authentication utilities
│   ├── validations.ts            # Zod schemas
│   ├── prisma.ts                 # Prisma client
│   ├── api-response.ts           # API response formatter
│   ├── middleware.ts             # API middleware
│   └── services/                 # Business logic
│       ├── member.service.ts     # Member service
│       ├── membership.service.ts # Membership service
│       ├── payment.service.ts    # Payment service
│       ├── attendance.service.ts # Attendance service
│       ├── trainer.service.ts    # Trainer service
│       └── notification.service.ts # Notification service
├── prisma/
│   ├── schema.prisma             # Database schema
│   ├── migrations/               # DB migrations
│   └── seed.ts                   # Seed script
├── __tests__/                    # Tests
│   ├── api/                     # API tests
│   └── services/                # Service tests
├── public/                       # Static assets
├── Dockerfile                    # Container image
├── docker-compose.yml            # Container orchestration
├── SETUP.md                      # Setup guide
├── jest.config.js                # Jest configuration
└── package.json                  # Dependencies
```

---

## Quick Start

### Prerequisites

- Node.js 18+ or Docker
- PostgreSQL 14+ (or use Supabase)
- pnpm (recommended) or npm/yarn

### Local Development (5 minutes)

```bash
# 1. Clone the repository
git clone <repo-url>
cd gym-manager

# 2. Install dependencies
pnpm install

# 3. Setup environment
cp .env.example .env.local
# Edit .env.local with your database URL

# 4. Setup database
pnpm prisma migrate dev
pnpm prisma db seed

# 5. Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo Login:**
- Email: `admin@gym.com`
- Password: `admin@123`

### Docker (One command)

```bash
docker-compose up -d
# App: http://localhost:3000
# Database: localhost:5432
```

---

## Configuration

### Environment Variables

Create `.env.local`:

```env
# Database Connection
POSTGRES_PRISMA_URL="postgresql://user:password@localhost:5432/gym_db"

# Authentication
JWT_SECRET="change-this-to-random-string-32-chars"
NEXTAUTH_SECRET="another-random-secret"

# WhatsApp (Optional)
WHATSAPP_ACCESS_TOKEN="your-token-from-meta"
WHATSAPP_BUSINESS_ACCOUNT_ID="your-business-account-id"
WHATSAPP_PHONE_NUMBER_ID="your-phone-number-id"

# Application
NODE_ENV="development"
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

### Database URL Formats

**PostgreSQL (Local):**
```
postgresql://gymadmin:password@localhost:5432/gym_db
```

**Supabase:**
```
postgresql://user:password@db.supabasenumber.supabase.co:5432/postgres
```

**Neon:**
```
postgresql://user:password@ep-*.neon.tech/dbname
```

---

## Database Schema

### Core Tables

**Users** - Application users with role-based access
```
id (UUID)
email (String, unique)
passwordHash (String)
role (ADMIN | STAFF)
createdAt, updatedAt
```

**Members** - Gym members
```
id (UUID)
firstName, lastName (String)
phone (String, unique)
email (String, optional)
dateOfBirth (Date, optional)
isActive (Boolean)
createdAt, updatedAt
```

**MembershipPlans** - Membership offerings
```
id (UUID)
name (String)
durationDays (Int)
price (Decimal)
description (String, optional)
createdAt, updatedAt
```

**Memberships** - Member subscriptions
```
id (UUID)
memberId (FK)
planId (FK)
expiryDate (DateTime)
createdAt, updatedAt
```

**Payments** - Payment records
```
id (UUID)
memberId (FK)
amount (Decimal)
paymentMethod (CASH | UPI | CARD)
notes (String, optional)
createdAt, updatedAt
```

**AttendanceLogs** - Check-in records
```
id (UUID)
memberId (FK)
checkedInAt (DateTime)
createdAt
```

**Trainers** - Gym trainers
```
id (UUID)
firstName, lastName (String)
phone (String)
email (String, optional)
specialization (String, optional)
isActive (Boolean)
createdAt, updatedAt
```

**TrainerAssignments** - Member-Trainer mappings
```
id (UUID)
trainerId (FK)
memberId (FK)
assignedDate (DateTime)
createdAt, updatedAt
```

**PTSessions** - Personal training sessions
```
id (UUID)
trainerId (FK)
memberId (FK)
sessionDate (DateTime)
notes (String, optional)
createdAt, updatedAt
```

**NotificationLogs** - Notification history
```
id (UUID)
memberId (FK)
type (String)
message (String)
status (PENDING | SENT | FAILED)
createdAt
```

---

## API Documentation

### Authentication

**Login Endpoint:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@gym.com",
  "password": "admin@123"
}

Response:
{
  "success": true,
  "data": {
    "user": { "id", "email", "role" },
    "token": "eyJhbGc..."
  }
}
```

All endpoints require: `Authorization: Bearer <TOKEN>`

### Endpoints

#### Members
```
GET    /api/members                    # List all members
POST   /api/members                    # Create member
GET    /api/members/:memberId          # Get member details
PUT    /api/members/:memberId          # Update member
DELETE /api/members/:memberId          # Deactivate member
```

#### Memberships
```
GET    /api/memberships                # List plans
POST   /api/memberships                # Create plan
POST   /api/members/:memberId/memberships  # Add membership
GET    /api/members/:memberId/memberships  # Get status
```

#### Payments
```
GET    /api/payments                   # List all payments
POST   /api/payments                   # Record payment
GET    /api/payments?memberId=x        # Get member payments
```

#### Attendance
```
GET    /api/attendance?type=today      # Today's check-ins
GET    /api/attendance?type=stats      # Attendance stats
POST   /api/attendance                 # Log check-in
GET    /api/attendance?memberId=x      # Member history
```

#### Trainers
```
GET    /api/trainers                   # List trainers
POST   /api/trainers                   # Create trainer
GET    /api/trainers/:trainerId        # Get trainer
PUT    /api/trainers/:trainerId        # Update trainer
```

#### Dashboard
```
GET    /api/dashboard                  # Dashboard metrics
```

#### Notifications
```
GET    /api/notifications?memberId=x   # Get logs
POST   /api/notifications              # Send notifications
```

---

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel console
3. Add environment variables
4. Deploy with one click

```bash
git push origin main
# Automatically deploys to Vercel
```

### Docker + VPS

```bash
# 1. Prepare your server
ssh user@your-vps.com
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# 2. Clone and deploy
git clone <repo> /opt/gym-manager
cd /opt/gym-manager
cp .env.example .env.local
# Edit .env.local with production secrets

# 3. Deploy
docker-compose up -d

# 4. Setup reverse proxy (Nginx)
# See SETUP.md for detailed Nginx config
```

### Environment Variables for Production

```env
POSTGRES_PRISMA_URL="postgresql://prod_user:prod_pass@db.example.com:5432/gym_prod"
JWT_SECRET="generate-with: openssl rand -base64 32"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"
WHATSAPP_ACCESS_TOKEN="your-production-token"
NODE_ENV="production"
NEXT_PUBLIC_API_URL="https://gym-manager.example.com"
```

---

## WhatsApp Integration

### Setup Instructions

1. **Create WhatsApp Business Account** at Meta Business Manager
2. **Get Credentials:**
   - Access Token
   - Business Account ID
   - Phone Number ID

3. **Create Message Templates** in WhatsApp Manager:

   **Template 1: membership_expiry_reminder**
   ```
   Hi {{1}}, your {{2}} membership expires in {{3}} days. 
   Please renew to continue. Reply HELP for support.
   ```

   **Template 2: payment_due_reminder**
   ```
   Hi {{1}}, we haven't received your payment in {{2}} days.
   Please pay to avoid service interruption. Thank you!
   ```

4. **Add Credentials** to `.env.local`:
   ```env
   WHATSAPP_ACCESS_TOKEN=your_token
   WHATSAPP_BUSINESS_ACCOUNT_ID=your_id
   WHATSAPP_PHONE_NUMBER_ID=your_phone_id
   ```

5. **Send Reminders** (manual or via cron):
   ```bash
   curl -X POST https://gym-manager.example.com/api/notifications \
     -H "Authorization: Bearer TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"action": "send-expiry-reminders"}'
   ```

### Cron Job for Automated Notifications

```bash
# Add to crontab (crontab -e)
0 9 * * * curl -X POST https://gym-manager.example.com/api/notifications \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"action":"send-expiry-reminders"}' 2>/dev/null
```

---

## Performance & Scaling

### Database Optimization

- ✅ Indexed columns for fast queries
- ✅ Normalized schema to prevent redundancy
- ✅ Proper foreign key relationships
- ✅ Connection pooling via Prisma

### Frontend Optimization

- ✅ Next.js code splitting
- ✅ Image optimization
- ✅ Lazy loading components
- ✅ CSS minification

### Caching Strategies

```typescript
// Implement Redis for high-traffic data
// E.g., cache member lists, dashboard metrics
const cacheKey = `members:list`;
const cachedData = await redis.get(cacheKey);
if (!cachedData) {
  const members = await MemberService.listMembers();
  await redis.set(cacheKey, JSON.stringify(members), 'EX', 3600);
}
```

### Load Testing

```bash
# Use k6 for load testing
npm install -g k6

# Create load-test.js and run:
k6 run load-test.js
```

---

## Security

### Authentication
- JWT tokens with 7-day expiry
- HTTP-only cookies
- Secure password hashing (bcrypt)

### Authorization
- Role-based access control
- Route protection with middleware
- API endpoint guards

### Input Validation
- Zod schema validation
- Type-safe request handling
- XSS prevention

### Database Security
- Parameterized queries (Prisma)
- SQL injection prevention
- Password hashing with bcrypt

### Deployment Security
- Environment variable isolation
- HTTPS/TLS required
- CORS configuration
- Rate limiting support

---

## Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL status
docker-compose ps

# View logs
docker-compose logs postgres

# Verify DATABASE_URL format
echo $DATABASE_URL
```

### Port Already in Use
```bash
# Find process using port 3000
sudo lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 pnpm dev
```

### Migration Issues
```bash
# View migration status
pnpm prisma migrate status

# Reset database (WARNING: deletes data)
pnpm prisma migrate reset

# Create manual migration
pnpm prisma migrate dev --name fix_name
```

### Authentication Issues
```bash
# Verify JWT_SECRET is set
echo $JWT_SECRET

# Check token validity
# Use jwt.io to decode tokens

# Clear browser localStorage
localStorage.clear()
```

### WhatsApp Not Sending
```bash
# Check API credentials
echo $WHATSAPP_ACCESS_TOKEN
echo $WHATSAPP_BUSINESS_ACCOUNT_ID

# View notification logs
SELECT * FROM notification_logs WHERE status='FAILED';

# Test endpoint manually
curl -X POST http://localhost:3000/api/notifications \
  -H "Authorization: Bearer TOKEN" \
  -d '{"action":"send-expiry-reminders"}'
```

---

## Testing

### Run Tests

```bash
# Unit tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage report
pnpm test -- --coverage
```

### Test Files Location

- Service tests: `__tests__/services/`
- API tests: `__tests__/api/`

### Setup Test Database

```bash
# Create test database
createdb gym_db_test

# Run migrations
DATABASE_URL="postgresql://...gym_db_test" pnpm prisma migrate deploy
```

---

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## License

MIT License - see LICENSE file for details

---

## Support

- 📖 **Documentation**: See `SETUP.md` for detailed guides
- 🐛 **Issues**: Report bugs on GitHub Issues
- 💬 **Discussions**: Use GitHub Discussions for questions
- 📧 **Email**: Support email (configure in repo)

---

## Roadmap

- [ ] Advanced analytics dashboard
- [ ] Batch member imports
- [ ] Payment gateway integration (Stripe, RazorPay)
- [ ] Multi-branch support
- [ ] Mobile app (React Native)
- [ ] AI-powered member insights
- [ ] Video intro tutorials

---

## Made with ❤️

Built with production-grade standards for real gym operations.

**Last Updated:** 2026 | **Status:** Production Ready ✓
