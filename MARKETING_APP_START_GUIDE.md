# Marketing App: Local Startup Guide

This guide starts the Marketing Planning frontend, NestJS backend, PostgreSQL database, and Redis cache on Windows using PowerShell.

## 1. Prerequisites

Install and open Docker Desktop, and install Node.js (npm is included). Check they are available from PowerShell:

```powershell
node --version
npm --version
docker --version
docker compose version
```

Use a Node.js version supported by the project dependencies. The database and cache run as Docker containers; PostgreSQL and Redis do not need separate Windows installs.

## 2. Know the local folders and ports

Current folders:

```text
D:\Ravindu\Documents\Uni\SProject\
└── Frontend\                        Git repository root
    ├── marketing-frontend\          Next.js app
    └── marketing-backend\           NestJS API, Prisma, Docker Compose
```

The local services use these ports:

| Service | Address |
|---|---|
| Frontend | http://localhost:3000/marketing |
| Backend API | http://localhost:4000 |
| PostgreSQL | localhost:5432, database `asara_marketing` |
| Redis | localhost:6379 |

If the folder layout changes, update these commands to match the new paths.

## 3. First-time setup

Run these commands once from PowerShell. Keep the `marketing-backend` folder as the current directory for the backend commands:

```powershell
Set-Location 'D:\Ravindu\Documents\Uni\SProject\Frontend\marketing-backend'
npm.cmd ci
```

Check that `marketing-backend\.env` exists. If it does not, create it from the example:

```powershell
Copy-Item .env.example .env
```

The `.env` file should point to the local services. Example values for this project:

```dotenv
DATABASE_URL="postgresql://asara:asara_dev_password@localhost:5432/asara_marketing?schema=public"
REDIS_URL="redis://localhost:6379"
```

Do not commit `.env` or share real credentials. Start the containers and generate Prisma Client:

```powershell
docker compose up -d
npm.cmd run prisma:generate
```

For an empty database, apply the checked-in migrations and load sample providers:

```powershell
npx.cmd prisma migrate deploy
npm.cmd run prisma:seed
```

The seed command can be run again; it upserts the sample providers. **Do not run `docker compose down -v`** unless you intentionally want to delete the local database and Redis data volumes.

Install frontend dependencies once:

```powershell
Set-Location 'D:\Ravindu\Documents\Uni\SProject\Frontend\marketing-frontend'
npm.cmd ci
```

## 4. Start the app each time

Open three PowerShell terminals. Do not close them while using the app.

### Terminal 1: Database and Redis

```powershell
Set-Location 'D:\Ravindu\Documents\Uni\SProject\Frontend\marketing-backend'
docker compose up -d
docker compose ps
```

Wait until PostgreSQL and Redis show as running/healthy before starting the backend.

### Terminal 2: Backend API

```powershell
Set-Location 'D:\Ravindu\Documents\Uni\SProject\Frontend\marketing-backend'
npm.cmd run start:dev
```

Wait for a message that the API is running at `http://localhost:4000`. Leave this terminal open.

### Terminal 3: Frontend

```powershell
Set-Location 'D:\Ravindu\Documents\Uni\SProject\Frontend\marketing-frontend'
npm.cmd run dev
```

Open this page in your browser:

```text
http://localhost:3000/marketing
```

## 5. Database access from VS Code

Connect the SQLTools PostgreSQL connection to:

```text
Server: localhost
Port: 5432
Database: asara_marketing
Username: asara
Password: asara_dev_password
SSL: disabled for this local Docker setup
```

In SQLTools, choose **Ask on connect** if you do not want the password saved in VS Code settings. The SQLTools connection is only for inspecting/querying the database; the backend uses the `DATABASE_URL` in `marketing-backend\.env`.

## 6. Common fixes

### The page says it cannot save or create a plan

Check that all of these are running:

1. Docker Desktop is open.
2. `docker compose ps` in `marketing-backend` shows PostgreSQL and Redis running.
3. The backend terminal says it is listening on port 4000 and has no Prisma connection error.
4. The frontend is open at port 3000.
5. `marketing-backend\.env` has the expected database URL and Redis URL.

If the API was stopped, restart Terminal 2. If PostgreSQL was stopped, run `docker compose up -d` in Terminal 1, wait for it to become healthy, then restart the backend.

### A port is already in use

Only run one backend on port 4000 and one frontend on port 3000. Close the old terminal running that service, then start it again. Do not randomly change ports unless you also update the frontend API URL (`NEXT_PUBLIC_MARKETING_API_URL`) to match.

### Prisma reports that a table or migration is missing

From `marketing-backend`, run:

```powershell
npm.cmd run prisma:generate
npx.cmd prisma migrate deploy
```

Do not reset or delete the database to fix a migration error if it contains data. Check the error and back up the database first.

### Stop services

Press `Ctrl+C` in the backend and frontend terminals. To stop PostgreSQL and Redis while keeping their data:

```powershell
Set-Location 'D:\Ravindu\Documents\Uni\SProject\Frontend\marketing-backend'
docker compose stop
```

Start them next time with `docker compose up -d`.
