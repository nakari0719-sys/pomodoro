# Development Guidelines

Use this document for engineering rules that are too detailed for `AGENTS.md`.

## Repository Structure

- `src/app` or `src/routes`: routing, pages, layouts, server actions, route handlers.
- `src/features/<feature>`: feature-scoped UI, hooks, queries, mutations, schemas, and tests.
- `src/components`: shared presentational components.
- `src/lib`: adapters, clients, configuration, and integrations.
- `src/domain`: pure business logic, domain types, and invariants.
- `src/shared`: common helpers and constants.
- `docs`: specs, decisions, and runbooks.

## Stack

- Framework: {{FRAMEWORK}}
- Runtime: {{RUNTIME}}
- Package manager: {{PACKAGE_MANAGER}}
- TypeScript strict mode.
- Terraform for infrastructure as code when infrastructure resources are required.
- Tailwind CSS.
- Radix UI and shadcn/ui where appropriate.
- TanStack libraries where appropriate.
- Vitest and Testing Library.

## Development Workflow

1. Confirm and refine the spec: restate the request, surface ambiguities, and ask before guessing.
2. Wait for explicit approval before moving on.
3. Write tests first for acceptance criteria, boundary values, and error paths.
4. Implement the minimum code that makes the tests pass.
5. Verify with relevant build, start, Vitest, lint, type-check, and framework checks. Investigate every failure.
6. Run a code review after writing or changing program code. Fix review findings that should be addressed before handoff.
7. For infrastructure changes that affect deployment or cloud resources, run security checks before handoff.
8. Fix verification, code review, or security check failures. If the fix changes scope, loop back to spec confirmation.
9. Commit only when requested. Split commits by feature, fix, or refactor.

## Coding Standards

- Follow KISS, SOLID, and YAGNI.
- Prefer guard clauses and small functions.
- Use `ts-pattern` for complex branching when it improves clarity.
- Avoid files over roughly 100 lines without considering refactoring.
- Separate View, logic, types, schemas, API/data access, and shared helpers.
- Avoid `any`; prefer `unknown` plus validation.
- Validate external inputs with schemas.
- Keep user-facing states accessible and responsive.

## Verification Commands

- Install: {{INSTALL_COMMAND}}
- Development server: {{DEV_COMMAND}}
- Build: {{BUILD_COMMAND}}
- Test: {{TEST_COMMAND}}
- Lint: {{LINT_COMMAND}}
- Type check: {{TYPECHECK_COMMAND}}
- Format check: {{FORMAT_COMMAND}}

For Terraform changes, run relevant formatting, validation, planning, linting, and security checks such as `terraform fmt`, `terraform validate`, `terraform plan`, `tflint`, or `tfsec` when available.

## Approval Gates

Ask before deployment, production configuration, destructive commands, database migrations against non-local data, security-sensitive changes, auth changes, payment changes, or major dependency/framework changes.

Use Terraform for infrastructure changes unless the user explicitly chooses another tool. Do not apply infrastructure changes, deploy resources, or run commands against production-like environments without approval.

## Definition of Done

- Accepted spec is implemented.
- Relevant tests pass.
- Relevant verification commands pass or failures are explained.
- Program code has been reviewed and actionable review findings have been addressed.
- Infrastructure changes that affect deployment or cloud resources have passed relevant security checks, or unavailable checks are reported.
- Edge cases and accessibility are considered.
- No unrelated changes are included.
- Required approvals are obtained.
