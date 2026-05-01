# Gym Manager - Setup Guide

Production-ready gym management system with member tracking, attendance, and billing.

## Features

- **Member Management**: Add, edit, and manage gym members
- **Membership Plans**: Create and track membership plans with auto-expiry
- **Attendance Tracking**: QR code-based check-in with manual fallback
- **Payment Tracking**: Record payments, generate receipts, track dues
- **Trainer Management**: Manage trainers and PT sessions
- **WhatsApp Notifications**: Send membership expiry and payment reminders
- **Dashboard**: Real-time metrics and statistics
- **Mobile-First UI**: Optimized for mobile devices with bottom navigation

## Prerequisites

- Node.js 18+ or Docker
- PostgreSQL 14+ (if running locally)
- Supabase account (recommended) or local PostgreSQL
- WhatsApp Business Account (for notifications)

## Local Development Setup

### 1. Clone and Install Dependencies

```bash
git clone <your-repo>
cd gym-manager
pnpm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
# Database (use Supabase or local PostgreSQL)
POSTGRES_PRISMA_URL="postgresql://user:password@localhost:5432/gym_db"

# Authentication
JWT_SECRET="your-super-secret-key-change-this"
NEXTAUTH_SECRET="another-secret-key-change-this"

# WhatsApp (optional, for notifications)
WHATSAPP_ACCESS_TOKEN="your-whatsapp-token"
WHATSAPP_BUSINESS_ACCOUNT_ID="your-business-account-id"
```

### 3. Setup Database

```bash
# Run migrations
pnpm prisma migrate dev

# Seed with sample data
pnpm prisma db seed
```

### 4. Start Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo Credentials:**
- Email: `admin@gym.com`
- Password: `admin@123`

## Docker Deployment

### Prerequisites

- Docker and Docker Compose installed

### Quick Start

```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f app

# Run migrations (if not automatic)
docker-compose exec app pnpm prisma migrate deploy
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Configuration

Edit `docker-compose.yml` to change:
- Database credentials (user, password, database name)
- JWT and NextAuth secrets
- Port mappings

## Production Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Project Settings
4. Set DATABASE_URL in Environment Variables
5. Deploy

### VPS/Self-Hosted

1. **Prepare Server**
   ```bash
   # Install Docker & Docker Compose
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   
   # Install Docker Compose
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   sudo chmod +x /usr/local/bin/docker-compose
   ```

2. **Clone Repository**
   ```bash
   git clone <your-repo> /opt/gym-manager
   cd /opt/gym-manager
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with production values
   ```

4. **Update docker-compose.yml**
   - Change database passwords
   - Update JWT and NextAuth secrets
   - Configure domain name if using reverse proxy

5. **Deploy**
   ```bash
   docker-compose up -d
   ```

6. **Setup Reverse Proxy (Nginx)**
   ```nginx
   server {
       listen 80;
       server_name gym-manager.example.com;
       
       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

7. **Enable HTTPS (Let's Encrypt)**
   ```bash
   sudo apt-get install certbot nginx-certbot
   sudo certbot --nginx
   ```

## Database Management

### PostgreSQL Connection

**Local Development:**
```bash
psql -h localhost -U gymadmin -d gym_db
```

**Docker:**
```bash
docker-compose exec postgres psql -U gymadmin -d gym_db
```

### Backup & Restore

**Backup:**
```bash
docker-compose exec postgres pg_dump -U gymadmin gym_db > backup.sql
```

**Restore:**
```bash
docker-compose exec -T postgres psql -U gymadmin gym_db < backup.sql
```

## WhatsApp Integration

### Setup Instructions

1. Get WhatsApp Business Account credentials from Meta Business Manager
2. Create message templates in WhatsApp Business Manager:
   - `membership_expiry_reminder`
   - `payment_due_reminder`

3. Update `.env.local`:
   ```env
   WHATSAPP_ACCESS_TOKEN=your_token
   WHATSAPP_BUSINESS_ACCOUNT_ID=your_account_id
   WHATSAPP_PHONE_NUMBER_ID=your_phone_id
   ```

4. Send reminders via API:
   ```bash
   curl -X POST http://localhost:3000/api/notifications \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"action": "send-expiry-reminders"}'
   ```

## API Documentation

### Authentication

All API endpoints require Bearer token authentication:

```bash
Authorization: Bearer <JWT_TOKEN>
```

Get token by logging in:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@gym.com", "password": "admin@123"}'
```

### Key Endpoints

- **Members**: `GET/POST /api/members`, `GET/PUT/DELETE /api/members/:memberId`
- **Payments**: `GET/POST /api/payments`
- **Attendance**: `GET/POST /api/attendance`
- **Memberships**: `GET /api/memberships`, `POST /api/members/:memberId/memberships`
- **Dashboard**: `GET /api/dashboard`
- **Notifications**: `GET/POST /api/notifications`

## Troubleshooting

### Database Connection Error

```bash
# Check if PostgreSQL is running
docker-compose ps

# View logs
docker-compose logs postgres

# Restart services
docker-compose restart
```

### Port Already in Use

```bash
# Change port in docker-compose.yml
# Or kill existing process
sudo lsof -ti:3000 | xargs kill -9
```

### Migration Issues

```bash
# Reset database (WARNING: deletes all data)
pnpm prisma migrate reset

# Or manually run migrations
pnpm prisma migrate deploy
```

## Performance Optimization

1. **Database Indexing**: Already configured in Prisma schema
2. **Query Optimization**: Use proper filters and pagination
3. **Caching**: Implement Redis for session management
4. **Compression**: Enable gzip in production

## Security

- JWT-based authentication
- Password hashing with bcrypt
- Environment variable isolation
- SQL injection prevention with Prisma
- CORS configured for API endpoints

## Support & Documentation

- Prisma Docs: https://www.prisma.io/docs/
- Next.js Docs: https://nextjs.org/docs
- Zod Validation: https://zod.dev
- WhatsApp API: https://developers.facebook.com/docs/whatsapp

## License

MIT
