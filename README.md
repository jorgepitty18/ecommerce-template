# Ecommerce

Full-stack ecommerce template.

## Stack

- **Backend:** NestJS + Prisma + PostgreSQL + Redis
- **Frontend:** Next.js 14 + Tailwind + Supabase Auth
- **Payments:** Lemon Squeezy

## Quick Start

```bash
cp .env.example .env
docker compose up -d
```

Backend: http://localhost:4000
Frontend: http://localhost:3000

## Commands

| Command | Description |
|---|---|
| `make dev` | Start all services |
| `make db` | Push schema + seed |
| `make test` | Run tests |
| `make logs` | Tail logs |
