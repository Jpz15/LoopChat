# LoopChat

LoopChat is a mobile-first messaging app with private chats, group conversations, updates, calls, settings, and locally persisted messages.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/loopchat/app/(tabs)/index.tsx` — chats inbox with search and conversation navigation
- `artifacts/loopchat/app/chat/[id].tsx` — message thread with local send/persist behavior
- `artifacts/loopchat/app/(tabs)/updates.tsx` — status/update feed
- `artifacts/loopchat/app/(tabs)/calls.tsx` — recent call history
- `artifacts/loopchat/app/(tabs)/settings.tsx` — account and app settings
- `artifacts/loopchat/context/ChatContext.tsx` — local conversation/message state and AsyncStorage persistence
- `artifacts/loopchat/constants/colors.ts` — LoopChat light/dark semantic color tokens

## Architecture decisions

- The first build is frontend-only and uses AsyncStorage so the app is immediately usable without account or server setup.
- Expo Router tabs keep chats, updates, calls, and settings accessible as distinct mobile-native sections.
- The visual identity is original to LoopChat rather than copying WhatsApp branding or assets.

## Product

LoopChat provides a familiar private messaging workflow: browse and search conversations, open a thread, send messages, see read states, browse temporary updates, review calls, and manage basic profile, privacy, notification, chat, and help settings.

## User preferences

No additional preferences recorded.

## Gotchas

- Use the managed `artifacts/loopchat: expo` workflow for the mobile preview; do not run Expo directly from the shell.
- Keep message and conversation state in the chat context so new messages remain available after app reloads.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
