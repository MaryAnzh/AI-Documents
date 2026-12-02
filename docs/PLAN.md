# Plan: AI Text Assistant

## Phase 0. Decisions

- [ ] State: Redux Toolkit + RTK Query
- [ ] UI kit: custom, built on Emotion (tokens first)
- [ ] Monorepo: npm workspaces
- [ ] AI provider for text: Groq (recommended), fallback OpenRouter, local dev via Ollama
- [ ] AI provider for vision: Gemini Flash free tier (recommended) or Groq vision model; compare in Phase 8

## Phase 1. Repo scaffolding

- [ ] Monorepo: apps/web, apps/api, packages/shared
- [ ] ESLint + Prettier + eslint-plugin-boundaries + TypeScript (`tsc --noEmit`)
- [ ] `.env.example` committed, real `.env` ignored
- [ ] Vitest configured for web and api
- [ ] `vite-plugin-svgr` configured for `?react` imports
- [ ] Husky: pre-commit runs lint-staged (eslint + prettier on staged files)
- [ ] Husky: pre-push runs `tsc` and tests
- [ ] AGENTS.md, docs/PLAN.md, docs/AI-LOG.md
- [ ] GitHub Actions: lint, typecheck, test, `madge --circular`

## Phase 2. Infrastructure

- [ ] docker-compose: postgres, api, web
- [ ] Prisma schema + first migration
- [ ] Prisma seed script for local dev data
- [ ] Swagger available at /api/docs

## Phase 3. Backend: auth and profile (spec → code → tests → review)

- [ ] Spec: docs/specs/auth.md
- [ ] Register, login, JWT, password hashing (argon2 or bcrypt)
- [ ] Get and update profile
- [ ] Swagger annotations for all endpoints
- [ ] Vitest: service unit tests; e2e tests for register, login, invalid credentials, unauthorized access
- [ ] Record model mistakes in AI-LOG

## Phase 4. Design system (web)

- [ ] Design tokens in `constants` (colors, spacing, radii, typography; font sizes in rem)
- [ ] Light and dark themes as CSS variables; switch by system preference and manually
- [ ] Typography
- [ ] Button
- [ ] Icon + ICON_PICKER + IconName type
- [ ] Input (with error state)
- [ ] Toast
- [ ] Dropdown (items with icons)
- [ ] Sidebar
- [ ] Popup via portal
- [ ] Component tests (Vitest + Testing Library)

## Phase 5. Frontend shell and auth pages

- [ ] Layers: constants → types → utils → components → layout → pages
- [ ] Components stay pure (props only, no state or API imports)
- [ ] Header and Footer in layout
- [ ] Page layout and router
- [ ] Protected routes
- [ ] Redux auth slice + RTK Query endpoints
- [ ] Login, register, and profile pages built on the design system

## Phase 6. File uploads

- [ ] Spec: docs/specs/uploads.md
- [ ] Backend: Multer, size limit, type check by magic bytes, storage outside public directory
- [ ] Access to files only for the owner
- [ ] Frontend: upload, file list, download
- [ ] Tests for rejections (wrong type, too large, foreign file access)

## Phase 7. AI text assistant

- [ ] Spec: docs/specs/ai-text.md
- [ ] Provider abstraction (OpenAI-compatible client, config-driven)
- [ ] API keys only on the backend
- [ ] Per-user rate limit
- [ ] Text edit endpoint
- [ ] UI: select text, enter instruction, accept or reject result
- [ ] Tests with a mocked provider

## Phase 8. Images

- [ ] Spec: docs/specs/image-ocr.md
- [ ] Image → text (library and/or vision); compare on 10 test screenshots
- [ ] Table image → JSON (validated with zod) → xlsx (exceljs)
- [ ] Tests: JSON parser, xlsx builder

## Phase 9. Packaging

- [ ] README: architecture, AI workflow, run instructions
- [ ] Demo video (record-video skill)
- [ ] AI-LOG summary in docs
- [ ] Optional: deploy and add a live link
- [ ] LinkedIn post, Projects section
