# GitHub Copilot Instructions: pomodoro-web

## Project Overview

pomodoro-web is a local focus timer for learners, programmers, and other
knowledge workers. Its first milestone displays Japan Standard Time and supports
focus and break countdowns with completion notifications.

Read `AGENTS.md` for product context and non-goals. Read
`docs/development-guidelines.md` for the complete engineering rules.

## Architecture

- `src/features/clock/`: Japan-time display and tests
- `src/features/timer/`: timer UI, state logic, domain helpers, and tests
- `src/features/notifications/`: audio and browser-notification adapters
- `src/components/`: shared presentational components
- `src/domain/`: pure shared business logic and domain types
- `src/lib/`: adapters, configuration, and integrations

## Stack

- Vite, React, and strict TypeScript
- Tailwind CSS
- pnpm
- Vitest and Testing Library
- ESLint and Prettier

Do not add external services or dependencies without a concrete requirement and
approval.

## Critical Rules

- Represent Japan time with the explicit `Asia/Tokyo` timezone.
- Model timer states explicitly: idle, running, paused, and completed.
- Distinguish focus and break modes without relying on color alone.
- Derive elapsed time from timestamps; do not assume callbacks run precisely.
- Clean up timers and event listeners.
- Treat notification permission denial and audio failure as recoverable states.
- Persist only durations and mute preference; never persist active timer state.
- Avoid `any`, deep nesting, and mixed UI/domain responsibilities.
- Keep controls keyboard accessible and do not rely on color alone.

## Verification

- Install: `pnpm install`
- Dev: `pnpm dev`
- Build: `pnpm build`
- Test: `pnpm test`
- Lint: `pnpm lint`
- Type check: `pnpm typecheck`
- Format check: `pnpm format:check`

These scripts must be added when the application is scaffolded.

## Safety Gates

Ask before publishing, destructive actions, external services, unapproved
persistence, authentication, analytics, secrets, or major dependency changes.
Never commit credentials.
