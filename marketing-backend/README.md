# Marketing planning backend

The NestJS API uses Prisma with PostgreSQL. Plans own their channel allocations and action tasks. Providers are a read-only directory for founders. Redis optionally caches provider filter results.

## Local setup (PowerShell)

From `marketing-backend`, install Node.js and Docker Desktop, then run the following commands. Use a fresh local database for the initial migration.

```powershell
npm.cmd ci
Copy-Item .env.example .env
docker compose up -d
npm.cmd run prisma:generate
npx.cmd prisma migrate deploy
npm.cmd run prisma:seed
npm.cmd run start:dev
```

Skip the copy if `.env` already exists and check its `DATABASE_URL` and `REDIS_URL` against your local services. The API defaults to `http://localhost:4000`. Start the frontend separately from `Frontend/marketing-frontend` with `npm.cmd ci` and `npm.cmd run dev`. Open `http://localhost:3000/marketing`.

The seed upserts six example providers by ID. Plans and their channels are created through the API. `GET /api/providers` accepts `search`, `category` and `businessType`; `GET /api/providers/:id` returns one provider. Plan routes live under `/api/plans`, with channels and tasks under `/api/plans/:planId/channels` and `/api/plans/:planId/tasks`. `PUT /api/plans/:id/workspace` saves a plan's full channel allocation and task lists in one database transaction. The frontend loads the most recently updated plan when the marketing page opens.

## Database changes

The checked-in migration creates the schema on a new database. For subsequent schema changes in a disposable development database, run `npm.cmd run prisma:migrate` and commit the generated migration and schema. Use `npx.cmd prisma migrate deploy` to apply committed migrations elsewhere.

If a database was previously created with `prisma db push`, it may already contain these tables. Do not reset a database containing data. First compare its schema to the initial migration and back it up. Only if it matches, mark the migration as applied with `npx.cmd prisma migrate resolve --applied 20261223000000_init`, then run `migrate deploy`. A database with a different schema needs a tailored migration.

Run `npm.cmd test -- --runInBand` for recommendation tests and `npm.cmd run test:e2e -- --runInBand` for API tests. The API tests use mocked Prisma and Redis, so they do not verify a live PostgreSQL instance. To check the local database, create a plan through the frontend, restart the API, and retrieve the returned plan ID with `GET /api/plans/:id`.
