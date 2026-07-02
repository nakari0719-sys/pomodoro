# Project Setup Questionnaire

Use these questions to gather the minimum useful context for a web development project.

## 1. Product Background

1. What is the project name?
2. Why does this project exist?
3. Who are the primary users?
4. What are the top 3 user workflows?
5. What is explicitly out of scope?

## 2. Requirements

1. What should the first milestone deliver?
2. What are the acceptance criteria?
3. What are the important edge cases?
4. What empty, loading, error, and success states are required?
5. Are there accessibility, responsive, localization, or timezone requirements?

## 3. Technical Choices

1. Which framework should be used: Next.js, Vite React, Remix, Astro, or another option?
2. Which package manager should be used: pnpm, npm, yarn, bun, or another option?
3. Should TypeScript strict mode be required?
4. Should Tailwind CSS, Radix UI, shadcn/ui, TanStack libraries, and Vitest be used?
5. Are infrastructure resources required? If so, should Terraform be used for all infrastructure as code?
6. Are there required external APIs, databases, auth providers, payment providers, analytics tools, or MCP servers?

## 4. Constraints and Safety

1. Are there security, privacy, compliance, or data retention constraints?
2. Are there deployment targets or CI/CD requirements?
3. Are destructive commands, migrations, or production access allowed only after approval?
4. What security checks are required for infrastructure or deployment changes?
5. Are there dependencies or licenses that must be avoided?
6. Are there performance targets such as bundle size, Core Web Vitals, or API latency?

## 5. Development Workflow

1. What commands install dependencies, start development, build, test, lint, type-check, and format?
2. Should tests always be written before implementation?
3. Should code review be run after program code changes, and what review checklist should be used?
4. What branch, commit, and PR conventions should Codex follow?
5. What qualifies as Definition of Done?
6. Where should project decisions and specs be documented?
