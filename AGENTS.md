# AGENTS.md

## Project

AI text assistant demo: edit text with a free AI assistant, extract text from images,
convert table screenshots to xlsx. Also includes registration, login, profile editing,
and file uploads (png, jpg, pdf, docx, xlsx, txt).

The repository root is `AI-Documents/`. Files outside this folder are not part of the project.
Do not read, reference, or create them.

## Repository layout

```
apps/web          React + TypeScript + Vite + Redux Toolkit + Emotion
apps/api          NestJS + Prisma + PostgreSQL + Swagger
packages/shared   shared types and zod schemas
docs/             PLAN.md, AI-LOG.md, specs/
```

## Commands

Planned, update after Phase 1:

- Install: `npm install` (clean install: `npm ci`)
- Dev stack: `docker compose up`
- Web dev: `npm run dev -w apps/web`
- API dev: `npm run start:dev -w apps/api`
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- Tests: `npm test`
- Circular imports: `npm run circular`

Workspaces are declared in the root `package.json` under `"workspaces": ["apps/*", "packages/*"]`.

## Working agreement

- The user runs all commands (install, lint, typecheck, tests, docker).
  Do not run them yourself. Ask the user to run them and paste the output,
  then rely on that output.
- Before changing a file, briefly state what you are changing and why.
- Do not touch files outside the current task block.
- Spec first: no feature code without `docs/specs/<feature>.md`.
  Agree on the spec before implementing.
- A task is done when lint, typecheck, and tests pass and the work meets
  the acceptance criteria in the spec.
- At the end of a task, tick items in `docs/PLAN.md` and add model mistakes
  to `docs/AI-LOG.md`.
- Reply to the user in Russian. Code, identifiers, code comments, and commit
  messages are in English.

## Architecture rules (apps/web)

Allowed imports per layer:

- `constants`: nothing from the project (asset imports are allowed).
- `types`: `constants` (type-only imports).
- `utils`: `constants`, `types`.
- `api`: `utils`, `types`, `constants`.
- `state`: `api`, `utils`, `types`, `constants`.
- `components`: `utils`, `types`, `constants`. Pure UI driven by props.
  Must not import `state`, `api`, `layout`, or `pages`.
- `layout`: `components`, `state`, `utils`, `types`, `constants`.
- `pages`: any layer.

No circular imports. Enforced by `eslint-plugin-boundaries` and `madge --circular`.

## Architecture rules (apps/api)

- Each feature lives in its own module folder with controller, service, and DTOs.
- Only services access Prisma. Controllers do not.
- Validate all input at the boundary.

## Code style

- Comment only code that needs clarification. Do not add other comments.
- TypeScript strict mode. Avoid `any`.
- Use design tokens from `constants` for colors, spacing, and radii. No hardcoded
  values in components. Font sizes in `rem`.
- Never commit secrets. Keep `.env.example` up to date; `.env` is ignored.

## Security

- Passwords are hashed. Password hashes are never returned in responses.
- AI provider keys live only in `apps/api`. The browser never receives them.
- Uploads are checked by size and magic bytes, not by extension alone.
  Files are stored outside the public directory and are accessible only to their owner.

## Testing

- Vitest for `apps/web` and `apps/api`.
- Component tests use Testing Library.
- Tests never call real AI providers. Mock them.

## Documents

- `docs/PLAN.md`: phase checklist.
- `docs/specs/<feature>.md`: requirements, scenarios, acceptance criteria.
- `docs/AI-LOG.md`: model mistakes. What happened, how it was caught, how it was fixed.
