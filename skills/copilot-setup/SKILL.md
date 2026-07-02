---
name: copilot-setup
description: "Use when: setting up or improving GitHub Copilot configuration for a project. Creates .github/copilot-instructions.md and optional path-specific instructions in .github/instructions/. Derives content from existing AGENTS.md and docs/development-guidelines.md when available."
argument-hint: "target project path or area to configure (e.g., terraform, tests, api)"
---

# Copilot Setup Skill

Use this skill to add or improve GitHub Copilot configuration in a project.

## Goal

Create a concise `.github/copilot-instructions.md` and path-specific instructions under `.github/instructions/` so Copilot understands the project's stack, coding standards, architecture boundaries, and safety gates.

## When to Use

- A project has `AGENTS.md` or `docs/development-guidelines.md` but no `.github/copilot-instructions.md`
- The existing `.github/copilot-instructions.md` is generic or outdated
- The user wants path-specific instructions for specific areas such as Terraform, tests, API, or frontend
- The user asks to "set up Copilot", "add Copilot instructions", or "configure Copilot for this project"

## Inputs to Confirm

- Target project directory (default: current workspace)
- Whether to generate path-specific instruction files, and which areas (Terraform, tests, API, frontend, etc.)

## Workflow

1. Confirm the target project directory.
2. Read existing `AGENTS.md`, `docs/development-guidelines.md`, and any existing `.github/copilot-instructions.md`.
3. Inspect `README.md`, `package.json` (or equivalent), and the top-level directory structure.
4. Summarize what you found and what you plan to create or update. List open questions.
5. Wait for explicit user approval before writing any files.
6. Create or update `.github/copilot-instructions.md` using `templates/copilot-instructions-template.md` as a starting point:
   - Keep it under ~60 lines. Link to `AGENTS.md` and `docs/development-guidelines.md` rather than duplicating.
   - Include: project overview, key architecture boundaries, stack, critical coding standards, verification commands, and safety gates.
7. For each requested area, create a path-specific instructions file under `.github/instructions/`:
   - Use `applyTo` glob patterns scoped to the relevant file types or directories.
   - Use `templates/instructions/` files as reference examples.
   - Keep each file focused on one area. Link to full docs when more detail exists.
8. Report all created or updated files.

## Guardrails

- Do not duplicate content already in `AGENTS.md` or `docs/development-guidelines.md` — link to them instead.
- Do not use `applyTo: "**"` unless the instruction truly applies to every file in the project.
- Keep each path-specific instructions file short and focused.
- Do not include secrets, credentials, or sensitive infrastructure details in instruction files.
- If the project already has path-specific instructions, preserve them and add or merge new content.
