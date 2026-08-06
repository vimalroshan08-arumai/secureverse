# SecureVerse

This repository contains a full-stack demo for SecureVerse, combining a Next.js frontend with synthetic CPS security dashboards and a separate Express backend service.

## Project Structure

- `frontend/` - Next.js app with App Router and API route definitions.
- `backend/` - Express server with controllers, routes, and Prisma schema for future PostgreSQL integration.
- `database/` - Docker Compose and SQL seed/init scripts for PostgreSQL.

## Setup

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev`

### Database (optional)
1. `cd database`
2. `docker-compose up -d`
3. Use `backend/.env` to point Prisma at the DB.

## Notes
- All dashboard data is synthetic and illustrative.
- The frontend's `useMockData` hook fetches from `frontend/src/app/api/simulations/current/route.ts`.
- The backend service is separate and ready for future DB expansion.
