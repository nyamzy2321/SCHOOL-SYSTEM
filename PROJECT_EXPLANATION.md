# Advanced School Information & Navigation Platform - Complete Project Explanation

## Overview
Full-stack platform per spec: school website (6 modules), 360 virtual tour stub, Google Maps navigation stub, parent portal (auth/dashboard stubs), announcements (live API/DB CRUD), downloads, transport info placeholders.

Centralized digital environment for parents/students/visitors. Supports Cambridge/ZIMSEC/local curricula.

## Technologies Used
| Layer | Technologies |
|-------|--------------|
| **Frontend** | Next.js 14 (App Router), React 18, TailwindCSS, TypeScript, Lucide React icons, SWR (API fetching) |
| **Backend** | Node.js, Express.js, Prisma ORM v5, PostgreSQL, JWT auth, bcryptjs hashing, CORS |
| **Database** | PostgreSQL (Docker container), Prisma (migrations, studio, seed) |
| **DevOps** | Docker Compose (DB), Vercel (FE deploy), Railway/DigitalOcean (BE/DB), Git |
| **Integrations** | Google Maps API (@react-google-maps/api), Pannellum (360 images stub), PDF downloads (public/) |
| **Dev Tools** | VS Code, npm/yarn, Prisma Studio (DB UI) |

## Project Structure
```
school
