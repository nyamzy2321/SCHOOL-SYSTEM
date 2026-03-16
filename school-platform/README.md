# Advanced School Information & Navigation Platform

## Overview
Modern full-stack platform for schools: website, virtual tour, maps, parent portal.

Tech: Next.js/Tailwind (FE), Express/Prisma/Postgres (BE), Pannellum (tour), Google Maps.

## Quick Start

### Prerequisites
- Node.js 18+
- Docker (for DB)
- Google Maps API key (console.cloud.google.com → Maps → Credentials → Directions API)

### 1. Clone/Setup
```
git clone <repo>
cd school-platform
```

### 2. Backend
```
cd backend
cp .env.example .env  # Add DB_URL, JWT_SECRET
docker-compose up -d  # Start Postgres
npx prisma migrate dev
npm install
npm start  # Runs on :5000
```

### 3. Frontend
```
cd ../frontend
cp .env.example .env  # Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY, BACKEND_URL=http://localhost:5000
npm install
npm run dev  # :3000
```

### 4. Access
- Website: http://localhost:3000
- Parent Portal: /parent-portal/login
- Admin: Prisma Studio `npx prisma studio`

## Folder Structure
```
school-platform/
├── backend/     # Express API
├── frontend/    # Next.js app
├── docs/        # ERD etc.
└── docker-compose.yml
```

## Environment Variables
**backend/.env**
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/school_db?schema=public"
JWT_SECRET=your-super-secret-jwt-key-here
```

**frontend/.env.local**
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-maps-key
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

## Deployment
- Frontend: Vercel (connect repo)
- Backend + DB: Railway/DigitalOcean + Supabase Postgres

## API Endpoints
- POST /api/auth/login
- GET /api/announcements
- GET /api/parent/:id/dashboard

See backend/routes/ for more.

Happy coding! 🚀
