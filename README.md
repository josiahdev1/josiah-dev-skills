# Josiah Dev Skills (`josiah-dev-skills`)

**`josiah-dev-skills`** is a modular, local-first agent skills suite for **web development, mobile development, full-stack engineering, and website security auditing** across any tech stack—including **Next.js, React, Vue, Svelte, Laravel/PHP, Node.js/Express/NestJS, Python/FastAPI/Django, ASP.NET Core, React Native/Expo, Flutter, iOS/Android, PostgreSQL, MySQL, MongoDB, and Supabase**.

- **Runs 100% locally — no Docker, no manual setup:** Designed for **Antigravity, Claude Code, OpenCode, OpenAI Codex, Cursor**, and any coding agent that supports `SKILL.md`. Just copy and paste the prompt below—no manual installation commands or stack descriptions required.
- **Automatic stack & Supabase detection:** Your agent inspects the workspace automatically and activates Supabase skills (`supabase`, `supabase-postgres-best-practices`, `supabase-realtime-data`) whenever a project uses Supabase, while skipping them on non-Supabase projects.
- **Always up to date:** Automatically syncs `security-audit/` with Cloudflare's upstream [`security-audit-skill`](https://github.com/cloudflare/security-audit-skill) via GitHub Actions PRs without overwriting local extensions.

---

## Copy-Only Prompt (Antigravity, Claude Code, OpenCode, Codex, Cursor & Any Agent)

Only set `MODE` and/or `SKILLS` below, then copy and paste directly into your AI coding agent—no manual commands, no file lists, and no tech stack description needed:

```text
MODE = SECURITY_AUDIT_ONLY
# MODE options:
#   SECURITY_AUDIT_ONLY      -> Full-system security audit & hardening + docs/ reports (auto-includes Supabase security checks if Supabase is detected)
#   FULL_STACK_WITH_SUPABASE -> Full engineering, UI/mobile/backend, security audit, and Supabase/Postgres/Realtime skills
#   FULL_STACK_ANY_STACK     -> Full engineering, UI/mobile/backend, security audit, and GitHub workflow skills for any stack (Supabase optional)

SKILLS = ALL
# SKILLS options:
#   ALL -> Auto-select all skills matching MODE and the detected stack
#   Or pick specific skills (comma-separated):
#     security-audit, engineering-skills, frontend-design, web-backend-engineering,
#     mobile-engineering, supabase, supabase-postgres-best-practices, supabase-realtime-data,
#     github-writing-templates, github-stacked-prs

Work locally in this workspace without Docker:
1. Auto-Detect Stack: Inspect the workspace directly to detect the tech stack, frameworks, routes, APIs, auth/session flows, database/ORM, storage/realtime, and frontend/mobile components automatically—do not ask me to describe the stack or files.
2. Auto-Install & Sync Locally: Check your agent's local skills directory (`.agent/skills`, `.claude/skills`, `.agents/skills`, `.cursor/skills`, or global skills folder). If `josiah-dev-skills` (https://github.com/josiahdev1/skills) or Cloudflare's upstream `security-audit-skill` (https://github.com/cloudflare/security-audit-skill) is missing or outdated, automatically install/sync them locally into your matching agent skills path without asking me to run manual commands.
3. Load Matching Skills: Read the root `SKILL.md` orchestrator first, then load the `SKILL.md` files matching `MODE`, `SKILLS`, and the auto-detected stack (automatically activating `supabase`, `supabase-postgres-best-practices`, and `supabase-realtime-data` whenever Supabase is detected, and skipping them otherwise).
4. Execute & Verify:
   - In `SECURITY_AUDIT_ONLY`: Audit and harden the entire system end-to-end (auth, sessions, OTPs, CSRF, cookie flags, rate limits, IDOR/RBAC, mass assignment, SQL/NoSQL/command/template injection, XSS/SVG/HTML/exports, SSRF/open redirects, secrets/`.env`/client-bundle exposure, security headers/CORS, error leaks, dependency advisories, and Supabase RLS/`service_role`/Storage/Realtime checks when Supabase is present). Write `docs/SECURITY_AUDIT_REPORT.md`, `docs/FINDINGS_DETAIL.md`, and `docs/NEEDS_VALIDATION.md`, fix confirmed vulnerabilities cleanly, and verify typecheck, lint, tests, and production build pass with zero errors.
   - In `FULL_STACK_WITH_SUPABASE` or `FULL_STACK_ANY_STACK`: Apply all selected engineering, UI/mobile/backend, and security skills across the codebase, fix issues cleanly, and verify all checks pass with zero errors.
```

---

## Included Skills

| Skill | Focus |
| :--- | :--- |
| [SKILL.md](SKILL.md) | Master orchestrator (`josiah-dev-skills`) & mode-based routing |
| [engineering-skills/SKILL.md](engineering-skills/SKILL.md) | Universal full-stack architecture, security boundaries, validation, testing & CI/CD |
| [frontend-design/SKILL.md](frontend-design/SKILL.md) | UI/UX craft, responsive web & mobile layouts, WCAG accessibility, Tailwind v4 & `shadcn/ui` |
| [web-backend-engineering/SKILL.md](web-backend-engineering/SKILL.md) | APIs, auth/sessions, rate limiting, caching, servers & multi-stack web/backend engineering |
| [mobile-engineering/SKILL.md](mobile-engineering/SKILL.md) | React Native/Expo, Flutter, iOS/Android, offline/local state, permissions, hardware APIs & builds |
| [security-audit/SKILL.md](security-audit/SKILL.md) | Cloudflare-driven 6-phase defensive security audit, 14 threat handbooks, website-safety checks & `docs/` reports |
| [supabase/SKILL.md](supabase/SKILL.md) | Supabase Auth, RLS/Storage security checklist, CLI, MCP & migrations *(auto-activated when Supabase is used)* |
| [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) | 30+ prioritized Postgres indexing, RLS performance, pooling & query rules *(auto-activated when Supabase/Postgres is used)* |
| [supabase-realtime-data/SKILL.md](supabase-realtime-data/SKILL.md) | Authorized Realtime channels, subscription filters & `@supabase/ssr` helpers *(auto-activated when Supabase Realtime is used)* |
| [github-writing-templates/SKILL.md](github-writing-templates/SKILL.md) | Concise GitHub templates for PR descriptions, TDDs/RFCs, bug reports & tickets |
| [github-stacked-prs/SKILL.md](github-stacked-prs/SKILL.md) | Stacked PR workflow using GitHub's `gh-stack` extension |

---

## Credits

- **Josiah (Josiah Danielle Gallenero)** — Creator and maintainer of `engineering-skills`, `frontend-design`, `web-backend-engineering`, `mobile-engineering`, and the `josiah-dev-skills` orchestrator (`SKILL.md`).
- **Cloudflare** ([`https://github.com/cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill)) — Upstream source of `security-audit`, extended locally with multi-stack website-safety checks and automated validators.
- **Supabase** ([`https://github.com/supabase/agent-skills`](https://github.com/supabase/agent-skills)) — Upstream source of `supabase`, `supabase-postgres-best-practices`, and `supabase-realtime-data` (auto-activated when Supabase is used).
- **Proyecto 26** ([`https://github.com/proyecto26/github-skills`](https://github.com/proyecto26/github-skills)) — Upstream MIT-licensed source of `github-writing-templates` and `github-stacked-prs`.
