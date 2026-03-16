# School Platform Setup Guide (Windows CMD.exe)

**Important**: Use CMD.exe (not PowerShell) for `&` chaining.

## 1. Prerequisites
- Node.js 18+
- Docker Desktop running
- New CMD terminal

## 2. Database
```
cd "c:\Users\danie\OneDrive\Desktop\New folder (6)\school-platform"
docker-compose up -d
```

## 3. Backend
```
cd backend
npm install --force  # Fixes Prisma WASM/client issues
copy .env.example .env
npx prisma migrate dev --name init
npx prisma generate
npx prisma db seed
npm start
```
Wait for "Server running on port 5000". Test: http://localhost:5000/api/health

## 4. Frontend (New CMD from project root)
```
cd /d "c:\Users\danie\OneDrive\Desktop\New folder (6)\school-platform\frontend"
npm install --legacy-peer-deps
copy .env.local.example .env.local
npm run dev
```
Open http://localhost:3000

## Troubleshooting
- Port 3000 busy? Kill process.
- Prisma errors? Docker/DB up?
- TS errors? npm install.
- API fail? Backend running.

Done! Full platform live.
