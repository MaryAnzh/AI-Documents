# AI-Documents

An AI-assisted full-stack demo app: edit text with an AI assistant, extract text
from images, and turn table screenshots into Excel files.

> Status: in development. Phase 0–1 (project setup).

## Features (planned MVP)

- Registration, login, and profile editing
- File uploads: png, jpg, pdf, docx, xlsx, txt
- AI assistant for text editing
- Image to text (OCR)
- Table screenshot to xlsx

## Tech stack

- **Frontend:** React, TypeScript, Vite, Redux Toolkit, Emotion, Vitest
- **Backend:** NestJS, Prisma, PostgreSQL, Swagger, Vitest
- **Infrastructure:** Docker, npm workspaces

## Repository layout

```
apps/web          frontend
apps/api          backend
packages/shared   shared types and schemas
docs/             plan, specs, AI development log
```

## Getting started

Setup instructions will be added after Phase 1.

## Documentation

- [Plan](docs/PLAN.md)
- [AI development log](docs/AI-LOG.md)
- [Agent rules](AGENTS.md)
