# AGENTS.md: {{PROJECT_NAME}} Project Context

Keep this file short. It should contain stable project context that helps Codex understand why the project exists and what success means. Detailed coding rules, workflow, and verification commands belong in `docs/development-guidelines.md`.

## Project Profile

- Project name: {{PROJECT_NAME}}
- Background: {{BACKGROUND}}
- Business goal: {{BUSINESS_GOAL}}
- Primary users: {{TARGET_USERS}}
- Core workflows: {{CORE_WORKFLOWS}}
- Success metrics: {{SUCCESS_METRICS}}
- Non-goals: {{NON_GOALS}}

## Codex Operating Notes

- Use the project profile above as the source of truth for product and business context.
- Ask before guessing about unclear requirements, security, deployment, pricing, data retention, or permissions.
- Keep this file concise as the project evolves. Add only durable project-specific facts, decisions, goals, constraints, and non-goals.
- Move detailed engineering conventions, commands, and repeatable workflows to `docs/` or `skills/`.
- When project-specific assumptions become outdated while developing, update this file or the relevant doc so future sessions inherit the correction.

## References

- `docs/development-guidelines.md`: development workflow, coding standards, testing, verification, safety gates, and PR expectations.
- `skills/project-setup/SKILL.md`: use when a project is empty or underspecified.
- `skills/refactoring/SKILL.md`: use for behavior-preserving refactoring.
- `skills/beginner-study/SKILL.md`: use to create beginner-friendly HTML study material for implemented work.
