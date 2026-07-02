# Refactoring Skill

Use this skill when code becomes difficult to read, test, or extend, especially when files exceed roughly 100 lines or contain deeply nested logic.

## Goal

Improve maintainability without changing behavior. Keep refactors small, test-backed, and easy to review.

## When to Use

- A file grows beyond about 100 lines and has multiple responsibilities.
- View, logic, types, schemas, or data access are mixed together.
- Control flow has deep nesting or hard-to-read branching.
- Similar logic appears in multiple places.
- Tests are hard to write because logic is coupled to UI or side effects.

## Workflow

1. Identify the current behavior and existing tests.
2. Confirm the refactoring goal and non-goals with the user when scope is unclear.
3. Add characterization tests first if behavior is not already covered.
4. Extract pure logic, types, schemas, hooks, adapters, or components by responsibility.
5. Replace deep nesting with guard clauses, composition, or `ts-pattern` when appropriate.
6. Keep public APIs stable unless the user approves a breaking change.
7. Run relevant tests, lint, type-check, and build checks.
8. Report behavior-preserving changes and any follow-up opportunities.

## Preferred Extractions

- UI-only JSX into presentational components.
- Data fetching and mutation behavior into hooks or feature services.
- Business rules into pure domain functions.
- External input parsing into schemas.
- Repeated constants and helpers into feature-local utilities first, shared utilities only when reused across features.

## Guardrails

- Do not mix refactoring with feature changes unless explicitly approved.
- Do not rename public exports, routes, database fields, or API contracts without approval.
- Do not reduce test coverage.
- Do not introduce abstractions before there is a clear responsibility boundary.
