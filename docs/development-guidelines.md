# Development Guidelines

This document contains the engineering rules for pomodoro-web.

## First-Milestone Product Rules

- Display the current time in the explicit `Asia/Tokyo` timezone. Do not depend
  on the user's system timezone to represent Japan time.
- Update the displayed clock every second and clean up scheduled work when a
  component unmounts.
- Accept whole-minute focus durations from 1 through 180 minutes.
- Support start, pause, resume, and reset.
- Disable or clearly reject actions that are invalid for the current timer
  state.
- Support focus sessions with a 25-minute default and break sessions with a
  5-minute default.
- Accept whole-minute break durations from 1 through 60 minutes.
- Prepare the next focus or break mode after completion, but never auto-start it.
- When a countdown reaches zero, stop it at zero and provide visual, audio, and
  browser notifications.
- Browser notifications must handle unsupported, default, granted, and denied
  permission states without blocking the timer.
- Preserve a predictable state model: idle, running, paused, and completed.

## User-Facing States

- Empty/initial: Show a sensible 25-minute default before the user starts.
- Validation error: Explain that the duration must be a whole number from 1 to
  180 minutes. Do not start an invalid timer.
- Running: Show the remaining time and an available pause action.
- Paused: Keep the remaining time visible and provide resume and reset actions.
- Completed: Show that the active focus or break session is complete and provide
  a reset action.
- Notification unavailable/denied: Keep visual and audio completion feedback
  available and explain how browser notifications can be enabled.
- Loading and network errors are not applicable to the first milestone because
  it uses no external services.

## Accessibility and Responsive Design

- All controls must be reachable and usable with a keyboard.
- Use semantic buttons, associated labels, visible focus styles, and sufficient
  color contrast.
- Announce important timer state changes without announcing every elapsed
  second.
- Do not rely on color alone to communicate running, paused, error, or completed
  states.
- Use a calm, low-glare palette while preserving readable contrast and visible
  focus indicators.
- Support small phone screens and desktop layouts without horizontal overflow.
- Target current stable Chrome, Safari, Firefox, and Edge.

## Repository Structure

- `src/features/clock`: Japan-time display, hooks, and tests.
- `src/features/timer`: timer UI, state logic, domain helpers, and tests.
- `src/features/notifications`: audio and browser-notification adapters and tests.
- `src/components`: shared presentational components.
- `src/domain`: pure business logic, domain types, and invariants shared across
  features.
- `src/lib`: framework adapters, configuration, and integrations.
- `docs`: specifications, decisions, study material, and runbooks.

Prefer feature-local code until reuse across features is demonstrated.

## Stack

- Framework: Vite with React.
- Language/runtime: TypeScript in strict mode on a current Node.js LTS release.
- Package manager: pnpm.
- Styling: Tailwind CSS.
- Tests: Vitest, Testing Library, and `userEvent`.
- Quality tools: ESLint and Prettier.
- Browser capabilities: Web Audio or a bundled local audio asset, plus the
  Notifications API with feature detection.
- Local persistence: `localStorage` for focus duration, break duration, and mute
  preference only.
- External APIs, databases, authentication, payment, analytics, and
  infrastructure are not required for the first milestone.

Radix UI, shadcn/ui, and TanStack libraries may be introduced only when a
concrete requirement justifies them. Avoid adding dependencies for behavior
that React and browser APIs can express clearly.

## Development Workflow

1. Restate the requested behavior and surface ambiguities.
2. Obtain approval before expanding scope or making a durable product decision.
3. Write tests first for acceptance criteria, boundary values, and error paths.
4. Implement the smallest change that makes the tests pass.
5. Run the relevant format, lint, type-check, test, and build checks.
6. Review program-code changes for correctness, accessibility, timer cleanup,
   stale state, and unnecessary complexity.
7. Fix actionable findings before handoff.
8. Commit only when requested, keeping commits focused by feature, fix, or
   refactor.

## Coding Standards

- Follow KISS and YAGNI; apply SOLID principles where they clarify boundaries.
- Prefer pure functions for duration validation and countdown calculations.
- Derive elapsed time from timestamps rather than assuming timer callbacks run
  at exact intervals.
- Keep view code separate from timer logic and reusable domain rules.
- Prefer guard clauses and small functions.
- Avoid `any`; use precise types or `unknown` with validation.
- Clean up intervals, timeouts, and event listeners.
- Consider splitting files that exceed roughly 100 lines or mix
  responsibilities.
- Do not add a new library, abstraction, or shared helper without a demonstrated
  need.

## Testing Strategy

- Test user-observable behavior instead of implementation details.
- Cover duration boundaries: below 1, 1, 180, above 180, non-numeric, and
  non-integer input.
- Cover start, pause, resume, reset, and completion transitions.
- Cover focus and break modes using the approved durations and manual-start
  transitions.
- Cover 5-minute break defaults, 1-to-60-minute validation, and manual starts.
- Cover granted, denied, default, and unsupported browser-notification states.
- Mock audio and browser notification boundaries; do not depend on real device
  output in automated tests.
- Cover valid, invalid, corrupt, and unavailable `localStorage` states.
- Verify that active timer state, history, and notification permission are not
  persisted.
- Use fake timers and a fixed system time for deterministic clock and countdown
  tests.
- Verify the Japan-time display independently of the test machine's timezone.
- Cover keyboard operation and accessible names for interactive controls.
- Add a regression test before fixing a confirmed defect when practical.
- Do not skip, weaken, or delete a test merely to make the suite pass.

## Verification Commands

These commands become available when the Vite application is scaffolded:

- Install: `pnpm install`
- Development server: `pnpm dev`
- Build: `pnpm build`
- Test: `pnpm test`
- Lint: `pnpm lint`
- Type check: `pnpm typecheck`
- Format check: `pnpm format:check`

If a documented script does not yet exist, add it during application scaffolding
before treating the setup as complete.

## Approval Gates

Ask before:

- Publishing to GitHub Pages or changing the approved CI/CD design.
- Destructive commands or data deletion.
- Adding external services, authentication, analytics, secrets, or persistence
  beyond the approved local settings.
- Security-sensitive changes or collection of personal data.
- Changing the approved notification or break-session behavior.
- Major dependency or framework changes.
- Expanding the first milestone or changing accepted behavior.

Never commit credentials or real secrets. The first milestone should process all
timer state locally and retain no personal data.

## Performance and Delivery Targets

- Keep initial JavaScript at or below 200KB gzip.
- Reflect normal local UI interactions within 100ms.
- Keep displayed timer error within one second while active and on the first
  update after returning from the background.
- Run format, lint, type-check, test, and build jobs in GitHub Actions.
- Publish to GitHub Pages only after acceptance checks pass and the user
  explicitly approves the external deployment action.

## Approved Future Roadmap

Do not mix roadmap work into the first milestone.

- Milestone 2, in order:
  1. Add a manual-start 15-minute long break after four completed focus sessions.
  2. Add system, light, and dark themes using `prefers-color-scheme` by default.
  3. Restore active timers from timestamps when saved less than 12 hours ago.
- Milestone 3:
  - Store local session history in IndexedDB.
  - Show today, 7-day, and 30-day focused minutes and completed-session counts.
  - Provide full history deletion.
  - Do not add accounts, cloud sync, rankings, streaks, or productivity scores.

Define and approve milestone-specific acceptance criteria before implementing
any roadmap item.

## Git and Review Conventions

- Use short-lived branches named with the `codex/` prefix when a branch is
  requested.
- Use Conventional Commit-style messages such as `feat:`, `fix:`, `test:`,
  `refactor:`, `docs:`, and `chore:`.
- Keep pull requests focused and describe behavior, verification, accessibility
  impact, and unresolved decisions.
- Do not mix unrelated formatting or refactoring into feature commits.

## Definition of Done

- The accepted behavior is implemented without adding out-of-scope features.
- Relevant automated tests pass.
- Format, lint, type-check, and build checks pass, or any unavailable check is
  clearly reported.
- Program code has been reviewed and actionable findings are resolved.
- Empty, validation, running, paused, and completed states are handled.
- Focus and break sessions, audio feedback, and browser-notification fallbacks
  are handled.
- Approved settings persist locally without persisting active timer state.
- Performance targets and GitHub Actions checks pass.
- Keyboard access, responsive layout, and basic accessibility are verified.
- Documentation reflects durable decisions.
- No unrelated changes or secrets are included.
