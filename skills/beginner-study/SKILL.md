---
name: beginner-study
description: "Use when: creating beginner-friendly study materials after Codex implements, fixes, or refactors code. Generates Japanese HTML explanations in docs/beginner-study covering what changed, implementation points, source code examples, related concepts, and things beginners should know."
argument-hint: "implementation or topic to explain"
---

# Beginner Study Skill

Use this skill when the user wants a programming beginner to understand what Codex implemented, why it was implemented that way, and what related concepts are worth learning next.

## Goal

Create beginner-friendly HTML study material under `docs/beginner-study/`.

The material should explain the implementation in plain Japanese, include concrete code examples where useful, and make the learning experience approachable with visual structure, optional emoji, and light interaction or animation.

## When to Use

- After Codex implements a feature, bug fix, refactor, or project setup.
- When the user asks what was implemented or how the code works.
- When the user asks for beginner explanations, learning notes, study material, handouts, HTML docs, or onboarding material.
- When a project owner wants future learners to review the work without reading the entire source code first.

## Output Location

Write generated study material to `docs/beginner-study/` in the target project.

Recommended files:

- `docs/beginner-study/index.html`: a table of contents for available study pages.
- `docs/beginner-study/YYYY-MM-DD-<topic>.html`: one study page per implementation topic.

If the project already has files in `docs/beginner-study/`, preserve them and add a new page or update the index.

## Workflow

1. Identify the implementation to explain.
   - Prefer the current diff, recent commit, changed files, or user-specified topic.
   - If the scope is unclear, ask which implementation should be explained.
2. Inspect the relevant source files and tests.
3. Summarize the implementation for yourself before writing the page.
4. Create `docs/beginner-study/` if it does not exist.
5. Create or update `index.html` with links to study pages.
6. Create one topic-specific HTML page.
7. Verify that links work and the HTML is readable as a standalone file.
8. Report the created or updated files.

## Page Requirements

Each HTML page should be self-contained and readable in a browser without a build step.

Write in Japanese unless the user requests another language.

Include sections like these when relevant:

- Overview: what Codex implemented in one short explanation.
- File map: which files changed and what each file is responsible for.
- Before and after: what problem existed and what changed.
- Implementation points: important decisions, data flow, components, functions, types, tests, or commands.
- Beginner notes: concepts a beginner should know before reading the code.
- Code examples: short, focused snippets with plain-language explanations.
- Try it yourself: small exercises or reading prompts.
- Related concepts: keywords and next topics to study.
- Glossary: project-specific terms and programming terms.
- Questions to ask next: unresolved or useful follow-up questions.

## HTML and Design Guidelines

- Use semantic HTML: `header`, `main`, `section`, `article`, `nav`, `details`, and `code` where appropriate.
- Keep the page calm and readable. Prefer simple layouts, clear headings, and enough spacing.
- Emoji may be used sparingly to make sections approachable, but do not rely on emoji alone to convey meaning.
- Include syntax-highlight-like styling with CSS for code blocks if no highlighter is available.
- Use small diagrams made with HTML/CSS when they help explain flow, state, or file relationships.
- Light animation is allowed when it helps learning, such as revealing steps, highlighting a flow, or toggling explanations.
- If using jQuery, include it only inside the standalone HTML page, preferably from a CDN, and do not add it as a project dependency unless the user approves.
- Prefer a small inline vanilla JavaScript interaction when jQuery would be unnecessary.
- Ensure text remains readable on mobile and desktop.
- Do not add marketing-style landing pages; this is study material.

## Suggested HTML Structure

Use this structure as a starting point and adapt it to the implementation.

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>実装解説: TOPIC</title>
    <style>
      body { font-family: system-ui, sans-serif; line-height: 1.7; margin: 0; color: #1f2937; background: #f8fafc; }
      header, main { max-width: 960px; margin: 0 auto; padding: 24px; }
      section { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin: 16px 0; }
      code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
      pre { overflow-x: auto; background: #111827; color: #f9fafb; padding: 16px; border-radius: 8px; }
      .flow { display: grid; gap: 8px; }
      .step { border-left: 4px solid #2563eb; background: #eff6ff; padding: 12px; }
    </style>
  </head>
  <body>
    <header>
      <h1>実装解説: TOPIC</h1>
      <p>このページでは、Codex が何を実装したのかを初学者向けに説明します。</p>
    </header>
    <main>
      <section>
        <h2>まず全体像</h2>
        <p>SUMMARY</p>
      </section>
    </main>
  </body>
</html>
```

## Guardrails

- Do not change application behavior while generating study material.
- Do not include secrets, credentials, personal data, or private production data.
- Do not copy large source files into the HTML. Use small snippets and explain where to find the full code.
- Do not invent requirements or implementation details. If something is unknown, mark it as unknown or ask the user.
- Do not overwrite existing study pages unless the user asks. Prefer adding a new dated page.
