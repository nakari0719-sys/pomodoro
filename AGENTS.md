# AGENTS.md: pomodoro-web Project Context

Keep this file short. Detailed engineering rules, workflow, and verification
commands belong in `docs/development-guidelines.md`.

## Project Profile

- Project name: pomodoro-web
- Background: A focused timer for people studying or working.
- Product goal: Help learners, programmers, and other knowledge workers focus
  through a simple Pomodoro-style countdown.
- Primary users: People studying and programmers, plus anyone who wants a
  lightweight focus timer.
- Core workflows:
  1. Check the current time in Japan.
  2. Set a focus duration.
  3. Run focus and break timers with completion notifications.
- First milestone: A responsive local web app that displays Japan Standard Time
  and provides focus and break timers.
- Success criteria:
  - Japan time is displayed in `Asia/Tokyo` and updates every second.
  - A duration from 1 to 180 minutes can be set.
  - The countdown can be started, paused, resumed, and reset.
  - Focus and break sessions can be distinguished and operated.
  - Reaching zero produces visual, audio, and browser notifications.
  - Focus duration, break duration, and mute preference survive a reload.
  - Invalid durations are explained without starting the timer.
  - The interface uses a calm, eye-friendly color palette.
- Non-goals for the first milestone: Authentication, databases, cloud sync,
  analytics, multiple timezones, session history, statistics, active-timer
  persistence, long breaks, and theme switching.
- Approved roadmap:
  - Milestone 2: a 15-minute long break after four completed focus sessions,
    system/light/dark themes, then active-timer restoration.
  - Milestone 3: local-only session history and simple daily, 7-day, and 30-day
    statistics.

## Codex Operating Notes

- Treat the project profile above as the source of truth for product context.
- Ask before guessing about unclear requirements, security, deployment, data
  retention, or permissions.
- Do not add external APIs, authentication, analytics, or persistence beyond
  the approved local settings without approval.
- Keep this file concise and place detailed engineering conventions in `docs/`
  or repeatable workflows in `skills/`.
- Update the relevant guidance when a durable project decision changes.

## References

- `docs/development-guidelines.md`: engineering workflow, testing, verification,
  architecture, accessibility, and safety gates.
- `skills/project-setup/SKILL.md`: use when the project is underspecified.
- `skills/refactoring/SKILL.md`: use for behavior-preserving refactoring.
- `skills/beginner-study/SKILL.md`: use for beginner-friendly implementation
  explanations.
- `skills/copilot-setup/SKILL.md`: use when Copilot guidance needs updating.
