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

1. If you do not already have a local environment file, create one from the template:

   ```powershell
   if (-not (Test-Path .\backend\.env)) {
     Copy-Item .\backend\.env.example .\backend\.env
   }
   $dbPassword = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')
   $jwtSecret = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')
   $lines = foreach ($line in (Get-Content .\backend\.env.example)) {
     if ($line.StartsWith('JWT_SECRET=')) { 'JWT_SECRET=' + $jwtSecret }
     elseif ($line.StartsWith('POSTGRES_PASSWORD=')) { 'POSTGRES_PASSWORD=' + $dbPassword }
     elseif ($line.StartsWith('DATABASE_URL=')) { 'DATABASE_URL=postgresql://secureverse:' + $dbPassword + '@localhost:5432/secureverse_db?schema=public' }
     else { $line }
   }
   Set-Content .\backend\.env -Value $lines -Encoding ascii
   ```

   This writes the repository's default local settings and does not touch database data. Because a prior commit included a weak local database credential, do not reuse it. If you have an existing PostgreSQL volume, start the container and rotate the role password before running migrations:

   ```powershell
   $dbPassword = (Get-Content .\backend\.env | Where-Object { $_ -match '^POSTGRES_PASSWORD=' }) -split '=', 2 | Select-Object -Last 1
   docker compose --env-file .\backend\.env -f .\database\docker-compose.yml exec -u postgres postgres psql -U secureverse -d postgres -c "ALTER ROLE secureverse WITH PASSWORD '$dbPassword';"
   ```

   This alters the database role only; it does not delete or reset data. For a new empty volume, no manual role rotation is needed. The `.env` file is ignored by Git.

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
- The exposed credential has been removed from rewritten branch histories. Older clones, forks, backups, or GitHub-cached pull-request objects may still retain it; continue treating it as compromised and contact GitHub Support if old commit or blob URLs still expose it.

## Public static preview

The GitHub Pages workflow and Vercel configuration publish only the informational pages in `frontend/pages/` and their shared stylesheet. They exclude sign-in, the dashboard, browser scripts, and all backend/database code. The full app and PostgreSQL stay local; public visitors cannot use a developer's localhost API.

### Vercel

Import this repository into Vercel with the repository root (`.`) as the project root and the **Other** framework preset. The checked-in `vercel.json` builds and serves only the static preview; no environment variables or cloud database are needed. Vercel creates preview deployments for branches and a production deployment from the configured production branch. The site is not live until the repository is connected and a deployment succeeds.

### GitHub Pages

After merging the Pages workflow, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. A push to `master` then deploys the static preview at [https://vimalroshan08-arumai.github.io/secureverse/](https://vimalroshan08-arumai.github.io/secureverse/). The site is live only after the workflow succeeds.
