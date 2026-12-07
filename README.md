# SecureVerse

SecureVerse is a local-only, defensive cyber-physical systems (CPS) demo. It uses synthetic data to demonstrate analyst authentication, simulated CPS runs, alerts, and reports. It does not connect to real industrial systems or run attacks against external targets.

## Stack and scope

- **Frontend:** standalone HTML, CSS, and browser JavaScript in `frontend/`, served from Express.
- **Backend:** Express API in `backend/`, with HTTP-only cookie authentication.
- **Database:** local PostgreSQL 15 in Docker Compose; Prisma schema and migrations live in `backend/prisma/`.
- The Next.js files in `frontend/src/` are not the primary UI. Use the Express-served HTML app described below.
- Demo users, campaigns, alerts, and reports are synthetic development seed data only.

## Requirements

- Node.js 18 or newer and npm.
- Docker Desktop with Docker Compose.

## Local setup (PowerShell)

Run these commands from the repository root.

1. If you do not already have a local environment file, create one from the template and replace both local-only placeholders:

   ```powershell
   if (-not (Test-Path .\backend\.env)) {
     Copy-Item .\backend\.env.example .\backend\.env
     $dbPassword = [guid]::NewGuid().ToString('N')
     $jwtSecret = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')
     (Get-Content .\backend\.env -Raw).Replace('change-me-local-db-password', $dbPassword).Replace('replace-with-random-local-jwt-secret', $jwtSecret) |
       Set-Content .\backend\.env -Encoding ascii
   }
   ```

   If `backend/.env` already exists, keep it and check that it contains `JWT_SECRET` (at least 32 characters) and the PostgreSQL settings shown in `.env.example`; do not overwrite existing data. `backend/.env` is ignored by Git. Keep the database password in `POSTGRES_PASSWORD` and `DATABASE_URL` in sync if you change it manually.

2. Start the local database:

   ```powershell
   docker compose --env-file .\backend\.env -f .\database\docker-compose.yml up -d
   docker compose --env-file .\backend\.env -f .\database\docker-compose.yml ps
   ```

3. Install backend dependencies, generate Prisma Client, apply the checked-in migrations, and load optional development-only demo data:

   ```powershell
   Set-Location .\backend
   npm ci
   npm run db:generate
   npm run db:deploy
   npm run seed
   ```

4. Start the app:

   ```powershell
   npm run dev
   ```

   Open [http://localhost:5000](http://localhost:5000). To stop it, press `Ctrl+C`.

The optional seeded account is `demo@secureverse.com` / `Demo123!`. It is only for a local development database. A new account can also be created from the Sign Up page; new passwords must be at least 12 characters.

To stop the database without removing its data, run this from the repository root:

```powershell
docker compose --env-file .\backend\.env -f .\database\docker-compose.yml stop
```

## API

All API routes are same-origin with the frontend. Authenticated routes require the HTTP-only `token` cookie returned by sign-up or sign-in.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Create analyst account (`email`, `password`) |
| `POST` | `/api/auth/signin` | Sign in (`email`, `password`) |
| `POST` | `/api/auth/logout` | Clear the session cookie |
| `GET` | `/api/auth/me` | Return the authenticated user |
| `GET` | `/api/simulations/current` | Get the latest synthetic simulation |
| `POST` | `/api/simulations/start` | Start a synthetic CPS simulation |
| `GET` | `/api/simulations/history` | Get recent simulation history |
| `GET` | `/api/alerts/current` | Get recent simulation-generated alerts |
| `GET` | `/api/alerts/stream` | Stream synthetic demo alerts using Server-Sent Events |
| `GET` | `/api/reports/summary` | Get recent reports |
| `POST` | `/api/reports/generate` | Create a report for the latest simulation (`summary` optional, max 500 characters) |

Unexpected server errors are logged locally and returned as generic JSON messages. API and authentication failures do not expose database error details.

## Database and seed data

- Edit the Prisma schema in `backend/prisma/schema.prisma`, then create a migration with a name such as `npm run db:migrate -- --name add_report_field`.
- Apply existing migrations locally with `npm run db:deploy`.
- `npm run seed` is for development only; it creates an example analyst and synthetic campaign data. It does not reset an existing demo account password.
- PostgreSQL data stays in the local Docker volume named `database_pgdata`.

## GitHub Pages limitation

The Express-served app needs its backend and local PostgreSQL database. GitHub Pages serves static files only, so publishing the frontend there would not provide the API or database. A Pages copy cannot use a developer’s localhost backend for public visitors; this project does not deploy its backend or database to the cloud.
