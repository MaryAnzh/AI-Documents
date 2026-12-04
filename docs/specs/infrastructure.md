# Infrastructure (Phase 2)

Status: draft, pending implementation.

## Goal

`docker compose up` starts the dev stack: PostgreSQL, the API (NestJS, Prisma, Swagger) and the web app (Vite dev server).

## Decisions

- Swagger UI and a minimal NestJS bootstrap are part of Phase 2.
- Prisma 7.x stable (7.10.1 at the time of writing). Not the Prisma 8 RC.
- The first migration contains only the `User` model.
- The seed script is wired but creates no users. User rows and password hashing come in Phase 3.
- Host Node version: 24.15.0. Docker base image: `node:24-slim`.
- TypeScript stays on 5.9.x (madge peer dependency).

## Out of scope

Auth endpoints, JWT, password hashing, other models, CI changes (CI still uses Node 22), npm audit findings.

## Scenarios

- S1 Clean start: copy `.env.example` to `.env`, run `docker compose up --build`. PostgreSQL becomes healthy, the API applies migrations and starts, the web app starts.
- S2 Swagger: `GET http://localhost:3000/api/docs` returns 200 with the Swagger UI HTML.
- S3 Web: `http://localhost:5173` serves the app.
- S4 Migrations: `npx prisma migrate status` in `apps/api` reports the database is up to date. The `User` table exists.
- S5 Seed: `npm run db:seed -w apps/api` exits with code 0 and can run twice without errors.
- S6 Host access: Prisma CLI on the host connects to `localhost:5432` using `DATABASE_URL` from `.env`.
- S7 Config: `.env.example` lists every variable the stack reads. `.env` is git-ignored.

## Acceptance criteria

- AC1 Scenarios S1 to S7 pass, confirmed by command output pasted by the user.
- AC2 `npm run lint`, `npm run typecheck`, `npm test`, `npm run circular` pass.
- AC3 The generated Prisma client is git-ignored and ignored by ESLint and Prettier.
- AC4 No secrets are committed. Compose reads credentials from `.env`.
- AC5 Only `PrismaService` uses Prisma. Controllers do not.
- AC6 Tests are added only for new behavior (for example, the Swagger document builds).

## Plan

0. Baseline (done): `npm ci`, lint, typecheck, test, circular all pass.
1. Check peer dependencies of the chosen versions before installing.
2. Install NestJS 12, Prisma 7, `@prisma/adapter-pg`, `dotenv`, `tsx`, `@nestjs/cli` in `apps/api`.
3. Update `.env.example`: `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `DATABASE_URL` (host value, `localhost:5432`), `API_PORT`, `VITE_API_URL`.
4. Prisma config: `apps/api/prisma/schema.prisma` (generator `prisma-client`, output `../generated/prisma`, model `User`) and `apps/api/prisma.config.ts` (loads root `.env`, sets schema, migrations path, seed command, datasource URL).
5. Create the first migration with `prisma migrate dev --name init` (run by the user).
6. `PrismaService` using the `PrismaPg` adapter. Ignore `apps/api/generated` in `eslint.config.mjs`, `.prettierignore` and `.gitignore`.
7. Seed wiring: `apps/api/prisma/seed.ts` with no rows yet, `db:seed` script.
8. Spike: check that the Prisma 7 generated client works with the chosen module format. If it does not, switch `apps/api` to ESM. Then add the NestJS bootstrap: `main.ts`, `AppModule`, `PrismaModule`, Swagger at `api/docs`, and the `apps/api` tsconfig with decorators enabled.
9. Docker: root `Dockerfile` (`node:24-slim`, `HUSKY=0` for install), `.dockerignore`, `docker-compose.yml` with `postgres` (healthcheck, named volume), `api` (generate client, `migrate deploy`, start) and `web` (Vite on `0.0.0.0`). Anonymous volumes for every `node_modules` folder so Windows dependencies are not mounted into Linux.
10. Tests: one test that the Swagger document builds, if it adds value.
11. User verification: run S1 to S7 and AC2 commands, paste the output.
12. Docs: tick Phase 2 in `docs/PLAN.md`, add run instructions to `README.md`, update the `(Phase 3)` note for `start:dev` in `AGENTS.md`, log mistakes in `docs/AI-LOG.md`.

## Pinned versions

- Runtime: Node 24.15.0 (engines: root `^20.19.0 || >=22.12.0`)
- Nest: `@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express` ^12.6.3; `@nestjs/cli` ^12 (latest 12.0.15)
- Swagger: `@nestjs/swagger` ^12.1.3
- Prisma: `prisma`, `@prisma/client`, `@prisma/adapter-pg` 7.10.1 (exact, must match)
- Other: `rxjs` ^7, `reflect-metadata` ^0.2, `dotenv` ^18, `tsx` ^4

## Optional peers (not installed)

- `better-sqlite3` (Prisma peer): not used, PostgreSQL only.
- `class-validator`, `class-transformer`, `@fastify/static` (Swagger peers): not needed in Phase 2.
