# Project Setup Skill

Use this skill when creating a new project from this template, or when an existing repository is empty or lacks enough project-specific guidance for Codex to work safely and autonomously.

## Goal

Gather the information required to create or update a concise project-specific `AGENTS.md` for product and business context, then place detailed engineering rules in `docs/development-guidelines.md`.

When this skill is started from the template repository, treat the template repository as a reference source. Create or update files in the user-specified target project directory, not in the template repository itself, unless the user explicitly asks to modify the template.

## When to Use

- The repository is empty.
- `AGENTS.md` does not exist or is generic.
- The user wants to create a new project in a separate local directory based on this template.
- The user wants to apply this template to an existing project.
- The project stack, requirements, constraints, or verification commands are unclear.
- The user asks to initialize Codex, project rules, or agent guidance.

## Inputs to Collect

Ask the user for the following information. Do not invent answers for unknown business, security, deployment, or data requirements.

### Setup Mode and Target

- Whether this is a new project or an existing project.
- Target project path.
- Whether the target directory should be created if it does not exist.
- Whether the target project should be initialized with Git after setup.
- Whether an initial setup commit should be created after review.

### Product Context

- Project name.
- Background and motivation.
- Target users and primary personas.
- Core user workflows.
- Non-goals and out-of-scope items.

### Requirements

- Functional requirements.
- Acceptance criteria for the first milestone.
- Empty, loading, error, and success states.
- Accessibility and responsive design expectations.
- Localization or timezone requirements.

### Constraints

- Required framework and runtime.
- Package manager.
- Browser and device support.
- API, database, authentication, payment, analytics, or external service constraints.
- Security, privacy, data retention, compliance, and deployment constraints.
- Performance targets.

### Development Standards

- Preferred stack: Next.js/React, TypeScript, Tailwind CSS, Radix UI, shadcn/ui, TanStack libraries, Vitest.
- Directory structure preferences.
- Naming conventions.
- Testing strategy.
- Build, start, lint, type-check, format, and test commands.
- Commit and PR expectations.

## Workflow

1. Confirm whether the user is creating a new project or applying settings to an existing project.
2. Confirm the target project path. If the current repository is this template, do not use it as the target unless the user explicitly asks.
3. For a new project, create the target directory if needed, then generate project guidance there from the templates and user answers.
4. For an existing project, inspect the target repository for existing files and conventions before editing.
5. If the target repository is empty or underspecified, ask the project setup questions from `resources/project-questionnaire.md`.
6. If existing Codex guidance exists, read it and preserve project-specific rules, commands, constraints, and decisions.
7. Summarize the understood spec, the target path, the planned files to create or update, and any open questions.
8. Wait for explicit user approval before creating, replacing, or materially rewriting `AGENTS.md`.
9. Create or update `AGENTS.md` using `resources/agents-template.md` as a starting point.
10. Create or update `docs/development-guidelines.md` using `resources/development-guidelines-template.md` as a starting point.
11. Copy reusable skills from this template into the target project's `skills/` directory unless the user opts out.
12. For new projects, include `skills/project-setup/`, `skills/refactoring/`, `skills/beginner-study/`, and `skills/copilot-setup/`.
13. For existing projects, add missing reusable skills and preserve any existing project-specific skills.
14. Create `.github/copilot-instructions.md` in the target project using `templates/copilot-instructions-template.md` as a starting point. Fill in project details from the questionnaire answers.
15. Ask whether the user wants path-specific instruction files (e.g., Terraform, tests). If yes, copy and customize the relevant templates from `templates/instructions/` into `.github/instructions/`.
14. Include TODO markers only where the user explicitly has not decided.
15. Verify the generated files are internally consistent and do not include invented requirements.
16. For a new project, run `git init` and create an initial setup commit only if the user requested or approved it.
17. Report the created guidance, changed files, verification result, and remaining decisions.

## Output

- A short project-specific `AGENTS.md` at the repository root.
- A detailed `docs/development-guidelines.md` for coding rules, workflow, verification, and safety gates.
- Reusable skills copied into `skills/`, including `project-setup`, `refactoring`, and `beginner-study` for new projects.
- Optional `docs/project-brief.md` if the user wants a longer product-focused document.
- A short summary of unresolved questions and recommended next steps.
- For new projects, an optional initialized Git repository with an initial setup commit when approved.

## Guardrails

- Do not scaffold application code until the user approves the spec.
- Do not choose deployment, database, authentication, payment, or analytics services without confirmation.
- Do not add secrets or real credentials.
- Do not overwrite existing project-specific guidance without preserving relevant rules.
- Do not modify the template repository when the intended target is a separate new or existing project.
- Do not run `git init` or create commits in an existing project unless the user explicitly asks.
