# Kata Mutiara Dashboard

**Production-Ready Next.js Admin Dashboard** for managing daily inspirational quotes with automated scheduling and Firebase Cloud Messaging integration.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Latest-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Complete CRUD Operations** - Manage quotes with full create, read, update, delete functionality
- **Authentication & Authorization** - NextAuth.js with role-based access control (Super Admin, Admin, Editor)
- **Scheduled Publishing** - Schedule quotes for automatic publication at specific dates and times
- **Push Notifications** - Firebase Cloud Messaging integration for sending daily inspirational quotes
- **Analytics Dashboard** - Track views, shares, engagement metrics, and top-performing quotes
- **Responsive UI** - Modern interface built with Tailwind CSS and shadcn/ui components
- **PostgreSQL Database** - Production-grade database with Sequelize ORM
- **Vercel Cron Jobs** - Automated daily notification sending
- **RESTful API** - Complete public and admin API endpoints
- **Type Safety** - Full TypeScript implementation throughout the codebase

## Tech Stack

### Core
- **Framework**: Next.js 14.2 (App Router)
- **Language**: TypeScript 5.4
- **Database**: PostgreSQL + Sequelize ORM
- **Authentication**: NextAuth.js (Credentials Provider)
- **Push Notifications**: Firebase Cloud Messaging (FCM)

### UI & Styling
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts

### Development Tools
- **Validation**: Zod
- **Date Handling**: date-fns
- **State Management**: React hooks
- **API Client**: Native fetch

## Project Structure

```
kata-mutiara-dashboard/
├── src/
│   ├── app/
│   │   ├── (auth)/               # Authentication pages
│   │   │   └── login/
│   │   ├── (dashboard)/          # Dashboard pages
│   │   │   ├── dashboard/        # Home dashboard
│   │   │   ├── quotes/           # Quote management
│   │   │   ├── scheduler/        # Scheduling
│   │   │   ├── notifications/    # Notification logs
│   │   │   ├── analytics/        # Analytics
│   │   │   ├── users/            # User management
│   │   │   └── settings/         # Settings
│   │   └── api/
│   │       ├── auth/             # NextAuth endpoints
│   │       ├── admin/            # Admin API routes
│   │       ├── public/           # Public API routes
│   │       └── cron/             # Cron job endpoints
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   └── layout/               # Layout components
│   ├── lib/
│   │   ├── db/                   # Database models & migrations
│   │   ├── auth/                 # Auth configuration
│   │   ├── firebase/             # Firebase Admin SDK
│   │   └── utils/                # Utility functions
│   └── types/                    # TypeScript types
├── config/
│   └── database.js               # Sequelize configuration
├── seeders/                      # Database seeders
└── public/                       # Static assets
```

## Prerequisites

- **Node.js** 18+
- **PostgreSQL** 12+
- **Firebase Project** with Cloud Messaging enabled
- **npm** or **yarn** or **pnpm**

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd kata-mutiara-harian-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup PostgreSQL Database

**Option A: Local PostgreSQL**

```bash
# Install PostgreSQL
# macOS: brew install postgresql
# Ubuntu: sudo apt install postgresql

# Create database
createdb kata_mutiara_db
```

**Option B: Cloud PostgreSQL (Recommended)**

- **Neon.tech**: https://neon.tech (Free tier available)
- **Supabase**: https://supabase.com
- **Railway**: https://railway.app

Copy the connection string provided by your database provider.

### 4. Setup Firebase Cloud Messaging

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable **Cloud Messaging**
4. Go to **Project Settings** → **Service Accounts**
5. Click **Generate new private key**
6. Download the JSON file

### 5. Configure Environment Variables

Create `.env.local` file in the root directory:

```bash
# Database
DATABASE_URL=postgresql://user:password@host:5432/kata_mutiara_db

# NextAuth
NEXTAUTH_SECRET=your-super-secret-key-min-32-chars
NEXTAUTH_URL=http://localhost:3000

# Firebase Admin SDK
FIREBASE_ADMIN_PROJECT_ID=your-project-id
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com

# Cron Secret
CRON_SECRET=your-cron-secret-key

# Upload Configuration (optional)
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Generate Secrets:**

```bash
# Generate NEXTAUTH_SECRET
openssl rand -base64 32

# Generate CRON_SECRET
openssl rand -base64 32
```

**Extract Firebase Credentials:**

From your downloaded Firebase service account JSON file, extract:
- `project_id` → `FIREBASE_ADMIN_PROJECT_ID`
- `private_key` → `FIREBASE_ADMIN_PRIVATE_KEY` (keep the quotes and \n)
- `client_email` → `FIREBASE_ADMIN_CLIENT_EMAIL`

### 6. Run Database Migrations

```bash
npm run db:migrate
```

### 7. Seed Demo Data

```bash
npm run db:seed
```

This creates two demo users:
- **Super Admin**: admin@katamutiara.com / admin123
- **Editor**: editor@katamutiara.com / admin123

### 8. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 9. Login

Use the demo credentials:
- **Email**: admin@katamutiara.com
- **Password**: admin123

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Import Project**
3. Select your GitHub repository
4. Configure environment variables (copy from `.env.local`)
5. Click **Deploy**

### 3. Setup Cron Job (Vercel)

The cron job is already configured in `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/send-notification",
      "schedule": "0 6 * * *"
    }
  ]
}
```

This sends notifications daily at 6:00 AM UTC.

### 4. Configure Production Database

In Vercel:
1. Go to **Settings** → **Environment Variables**
2. Set `DATABASE_URL` to your production PostgreSQL connection string
3. Redeploy

### 5. Run Production Migrations

After deployment, run migrations on production:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Link project
vercel link

# Run migrations
vercel env pull .env.production.local
npx sequelize-cli db:migrate --env production
```

## API Documentation

### Public Endpoints

#### Get Daily Quote

```http
GET /api/public/quotes/daily
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "content": "Quote content here",
    "author": "Author name",
    "category": "Motivasi",
    "imageUrl": "https://...",
    "publishedAt": "2025-01-01T06:00:00.000Z",
    "viewCount": 150,
    "shareCount": 25
  }
}
```

#### Get Quote History

```http
GET /api/public/quotes/history?page=1&limit=20
```

#### Register FCM Token

```http
POST /api/public/fcm/register
Content-Type: application/json

{
  "deviceId": "unique-device-id",
  "fcmToken": "firebase-token",
  "platform": "android",
  "appVersion": "1.0.0"
}
```

#### Track Quote View

```http
POST /api/public/analytics/view
Content-Type: application/json

{
  "quoteId": "uuid"
}
```

#### Track Quote Share

```http
POST /api/public/analytics/share
Content-Type: application/json

{
  "quoteId": "uuid"
}
```

### Admin Endpoints (Requires Authentication)

#### List Quotes

```http
GET /api/admin/quotes?page=1&limit=10&status=published&category=Motivasi&search=keyword
Authorization: Bearer <session-token>
```

#### Create Quote

```http
POST /api/admin/quotes
Authorization: Bearer <session-token>
Content-Type: application/json

{
  "content": "Quote content here",
  "author": "Author name",
  "category": "Motivasi",
  "status": "scheduled",
  "scheduledDate": "2025-01-01",
  "scheduledTime": "06:00:00",
  "isFeatured": false
}
```

#### Update Quote

```http
PUT /api/admin/quotes/:id
Authorization: Bearer <session-token>
Content-Type: application/json

{
  "content": "Updated content",
  "status": "published"
}
```

#### Delete Quote

```http
DELETE /api/admin/quotes/:id
Authorization: Bearer <session-token>
```

#### Get Analytics

```http
GET /api/admin/analytics?days=30
Authorization: Bearer <session-token>
```

### Super Admin Endpoints

#### List Users

```http
GET /api/admin/users?page=1&limit=10
Authorization: Bearer <session-token>
```

#### Create User

```http
POST /api/admin/users
Authorization: Bearer <session-token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "role": "editor",
  "isActive": true
}
```

## User Roles & Permissions

| Feature | Super Admin | Admin | Editor |
|---------|------------|-------|--------|
| View Dashboard | ✅ | ✅ | ✅ |
| Manage Quotes | ✅ | ✅ | ✅ |
| Schedule Quotes | ✅ | ✅ | ✅ |
| View Analytics | ✅ | ✅ | ✅ |
| View Notifications | ✅ | ✅ | ✅ |
| Manage Users | ✅ | ❌ | ❌ |
| System Settings | ✅ | ✅ | ❌ |

## Database Schema

### Users

```sql
users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role ENUM('super_admin', 'admin', 'editor'),
  isActive BOOLEAN DEFAULT true,
  lastLogin TIMESTAMP,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
)
```

### Quotes

```sql
quotes (
  id UUID PRIMARY KEY,
  content TEXT NOT NULL,
  author VARCHAR(255),
  category VARCHAR(100),
  imageUrl TEXT,
  scheduledDate DATE,
  scheduledTime TIME DEFAULT '06:00:00',
  publishedAt TIMESTAMP,
  status ENUM('draft', 'scheduled', 'published'),
  isFeatured BOOLEAN DEFAULT false,
  viewCount INTEGER DEFAULT 0,
  shareCount INTEGER DEFAULT 0,
  createdBy UUID REFERENCES users(id),
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
)
```

### FCM Tokens

```sql
fcm_tokens (
  id UUID PRIMARY KEY,
  deviceId VARCHAR(255) UNIQUE NOT NULL,
  fcmToken TEXT NOT NULL,
  platform ENUM('android', 'ios'),
  appVersion VARCHAR(50),
  isActive BOOLEAN DEFAULT true,
  lastActiveAt TIMESTAMP,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
)
```

### Notification Logs

```sql
notification_logs (
  id UUID PRIMARY KEY,
  quoteId UUID REFERENCES quotes(id),
  sentAt TIMESTAMP NOT NULL,
  totalSent INTEGER DEFAULT 0,
  successCount INTEGER DEFAULT 0,
  failedCount INTEGER DEFAULT 0,
  status ENUM('pending', 'processing', 'completed', 'failed'),
  errorMessage TEXT,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
)
```

## Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Database
npm run db:migrate   # Run migrations
npm run db:seed      # Seed demo data

# Linting
npm run lint         # Run ESLint
```

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth.js (32+ chars) | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `FIREBASE_ADMIN_PROJECT_ID` | Firebase project ID | Yes |
| `FIREBASE_ADMIN_PRIVATE_KEY` | Firebase private key | Yes |
| `FIREBASE_ADMIN_CLIENT_EMAIL` | Firebase client email | Yes |
| `CRON_SECRET` | Secret for cron endpoint protection | Yes |
| `MAX_FILE_SIZE` | Max upload file size in bytes | No |
| `ALLOWED_FILE_TYPES` | Comma-separated allowed MIME types | No |
| `NEXT_PUBLIC_APP_URL` | Public app URL | No |

## Troubleshooting

### Database Connection Issues

```bash
# Test PostgreSQL connection
psql $DATABASE_URL

# Check if database exists
psql -l
```

### Migration Errors

```bash
# Reset migrations (⚠️ This will delete all data)
npx sequelize-cli db:migrate:undo:all
npm run db:migrate
npm run db:seed
```

### Firebase Issues

- Verify your service account JSON is correctly formatted
- Ensure private key includes `\n` for newlines
- Check Firebase project has Cloud Messaging enabled

### NextAuth Errors

```bash
# Generate new secret
openssl rand -base64 32

# Update NEXTAUTH_SECRET in .env.local
```

## Performance Optimization

- Database connection pooling enabled (max 5 connections)
- API route caching for public endpoints
- Image optimization with Next.js Image component
- Pagination for all list views
- Indexed database columns for frequently queried fields

## Security Features

- Password hashing with bcrypt
- JWT-based session management
- Role-based access control
- API route protection with NextAuth middleware
- CSRF protection
- SQL injection prevention (Sequelize parameterized queries)
- XSS protection (React automatic escaping)
- Secure cron endpoint with secret token
- Environment variable validation

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Create an issue on GitHub
- Email: support@example.com

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [NextAuth.js](https://next-auth.js.org/)
- [Firebase](https://firebase.google.com/)
- [Sequelize](https://sequelize.org/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Built with ❤️ for the Indonesian developer community**
