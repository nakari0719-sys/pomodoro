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
- When the countdown reaches zero, stop it at zero and show a clear visual
  completion state. Audio notifications are out of scope for this milestone.
- Preserve a predictable state model: idle, running, paused, and completed.

## User-Facing States

- Empty/initial: Show a sensible 25-minute default before the user starts.
- Validation error: Explain that the duration must be a whole number from 1 to
  180 minutes. Do not start an invalid timer.
- Running: Show the remaining time and an available pause action.
- Paused: Keep the remaining time visible and provide resume and reset actions.
- Completed: Show that the focus session is complete and provide a reset action.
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
- Support small phone screens and desktop layouts without horizontal overflow.
- Target current stable Chrome, Safari, Firefox, and Edge.

## Repository Structure

- `src/features/clock`: Japan-time display, hooks, and tests.
- `src/features/timer`: timer UI, state logic, domain helpers, and tests.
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

- Deployment or CI/CD configuration.
- Destructive commands or data deletion.
- Adding external services, persistence, authentication, analytics, or secrets.
- Security-sensitive changes or collection of personal data.
- Major dependency or framework changes.
- Expanding the first milestone or changing accepted behavior.

Never commit credentials or real secrets. The first milestone should process all
timer state locally and retain no personal data.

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
- Keyboard access, responsive layout, and basic accessibility are verified.
- Documentation reflects durable decisions.
- No unrelated changes or secrets are included.
