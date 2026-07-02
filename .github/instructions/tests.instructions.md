---
applyTo: "**/*.test.ts,**/*.test.tsx,**/*.spec.ts,**/*.spec.tsx"
---

# Test Conventions

- Use Vitest with Testing Library and `userEvent`.
- Colocate tests next to the subject: `foo.ts` becomes `foo.test.ts`.
- Test user-observable behavior, acceptance criteria, boundary values, error
  paths, and important regressions.
- Use fake timers and fixed system time for deterministic clock and countdown
  tests.
- Verify Japan time independently of the test machine's timezone.
- Prefer accessible queries and exercise keyboard interactions.
- Mock only at system boundaries.
- Do not weaken, skip, or delete tests to make the suite pass without approval.
- Write tests before implementation for new behavior.
