# myapp

Fullstack TypeScript monorepo template.

## Stack

| Layer | Choice |
|---|---|
| Package manager | Bun |
| API runtime | Node |
| API framework | Fastify |
| Frontend | React + Vite + Tailwind v4 |
| Database | PostgreSQL via Supabase |
| ORM | Drizzle |
| Auth | Supabase Auth |
| Payments | Stripe |
| Monorepo | Bun workspaces |

## Setup

```bash
# 1. Replace "myapp" with your project name
grep -rl "myapp" . --include="*.json" --include="*.ts" --include="*.tsx" --include="*.md" | xargs sed -i 's/myapp/yourapp/g'

# 2. Copy env and fill in values
cp .env.example .env

# 3. Install dependencies
bun install

# 4. Run migrations
bun run db:migrate

# 5. Start dev servers
bun run dev
```

## Architecture

All workspaces under `packages/`, each with one responsibility:

- `packages/api/` - Fastify REST API (routes, middleware, services, db). Standalone server on port 3001.
- `packages/web/` - React web client via Vite (pages, components, hooks). Dev server on port 3000, proxies `/api` to the API server.
- `packages/shared/` - Types, Zod schemas, constants, API client.
- `packages/mobile/` - React Native client (future).

## Commands

```bash
bun run dev          # Run both dev servers (API + web)
bun run dev:api      # Run API only
bun run dev:web      # Run web only
bun test             # Run tests
bun run typecheck    # Type check all packages
bun run db:generate  # Generate migration from schema changes
bun run db:migrate   # Run migrations
bun run lint         # Lint
bun run format       # Format with Prettier
```

## Environment Variables

See `.env.example` for all required variables.
