# josiah-dev-skills

Modular web, mobile, full-stack, and website security audit skills installed locally on any machine (no Docker, automatic Supabase detection)—for **Antigravity, Claude Code, OpenCode, Codex, Cursor**, and any AI coding agent.

---

## How to Use (Copy & Paste)

1. Click the **Copy** icon on the prompt box below.
2. Open your project in **Antigravity, Claude Code, OpenCode, Codex, or Cursor** and paste it.
3. *(Optional)* Change `MODE` at the top (`SECURITY_AUDIT_ONLY`, `FULL_STACK_WITH_SUPABASE`, or `FULL_STACK_ANY_STACK`)—the agent will automatically install `https://github.com/josiahdev1/skills` + Cloudflare's `security-audit-skill` onto your machine and run.

```text
Install & run https://github.com/josiahdev1/skills (and sync Cloudflare's https://github.com/cloudflare/security-audit-skill) locally in this workspace—no Docker.

MODE = SECURITY_AUDIT_ONLY
# Options:
#   SECURITY_AUDIT_ONLY      -> Full-system security audit & hardening + docs/ reports (auto-includes Supabase checks if Supabase is detected)
#   FULL_STACK_WITH_SUPABASE -> Full engineering, UI/mobile/backend, security audit, and Supabase/Postgres/Realtime skills
#   FULL_STACK_ANY_STACK     -> Full engineering, UI/mobile/backend, security audit, and GitHub workflow skills for any stack (Supabase optional)

SKILLS = ALL
# Options: ALL, or comma-separated skill names (e.g. security-audit, engineering-skills, frontend-design, web-backend-engineering, mobile-engineering, supabase, supabase-postgres-best-practices, supabase-realtime-data)

1. Auto-Detect Stack: Inspect the workspace directly to detect the tech stack, routes, APIs, auth/session flows, database/ORM, storage/realtime, and UI/mobile components—do not ask me to describe the stack or files.
2. Auto-Install & Sync Locally: Check your local agent skills path (`.agent/skills`, `.claude/skills`, `.agents/skills`, `.cursor/skills`, or global skills folder). Install or sync `https://github.com/josiahdev1/skills` and `https://github.com/cloudflare/security-audit-skill` locally if missing or outdated—do not ask me to run manual commands first.
3. Load Skills: Read the root `SKILL.md` orchestrator first, then load all sub-skill `SKILL.md` files matching `MODE`, `SKILLS`, and the detected stack (auto-activating Supabase skills only if Supabase is present).
4. Execute & Verify:
   - In `SECURITY_AUDIT_ONLY`: Audit and harden the entire system (auth, sessions, OTPs, CSRF, cookie flags, rate limits, IDOR/RBAC, mass assignment, SQL/NoSQL/command/template injection, XSS/SVG/HTML/exports, SSRF/open redirects, secrets/`.env`/client-bundle exposure, security headers/CORS, error leaks, dependency advisories, and Supabase RLS/`service_role`/Storage/Realtime checks when Supabase is used). Write `docs/SECURITY_AUDIT_REPORT.md`, `docs/FINDINGS_DETAIL.md`, and `docs/NEEDS_VALIDATION.md`, fix confirmed vulnerabilities cleanly, and verify typecheck, lint, tests, and production build pass with zero errors.
   - In `FULL_STACK_WITH_SUPABASE` or `FULL_STACK_ANY_STACK`: Apply all selected skills across the codebase, fix issues cleanly, and verify all checks pass with zero errors.
```

---

## Included Skills

| Skill | Focus |
| :--- | :--- |
| [SKILL.md](SKILL.md) | Master orchestrator (`josiah-dev-skills`) & mode routing |
| [engineering-skills/SKILL.md](engineering-skills/SKILL.md) | Full-stack architecture, security boundaries, validation, testing & CI/CD |
| [frontend-design/SKILL.md](frontend-design/SKILL.md) | UI/UX, responsive web & mobile layouts, WCAG accessibility, Tailwind v4 & `shadcn/ui` |
| [web-backend-engineering/SKILL.md](web-backend-engineering/SKILL.md) | APIs, auth/sessions, rate limiting, caching, servers & multi-stack backends |
| [mobile-engineering/SKILL.md](mobile-engineering/SKILL.md) | React Native/Expo, Flutter, iOS/Android, offline/local state, permissions, hardware & builds |
| [security-audit/SKILL.md](security-audit/SKILL.md) | Cloudflare-driven 6-phase security audit, 14 threat handbooks, website-safety checks & `docs/` reports |
| [supabase/SKILL.md](supabase/SKILL.md) | Supabase Auth, RLS/Storage security, CLI, MCP & migrations *(auto-activated when Supabase is used)* |
| [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) | 30+ Postgres indexing, RLS performance, pooling & query rules *(auto-activated when Supabase/Postgres is used)* |
| [supabase-realtime-data/SKILL.md](supabase-realtime-data/SKILL.md) | Authorized Realtime channels, subscription filters & `@supabase/ssr` *(auto-activated when Supabase Realtime is used)* |
| [github-writing-templates/SKILL.md](github-writing-templates/SKILL.md) | Concise PR descriptions, TDDs/RFCs, bug reports & tickets |
| [github-stacked-prs/SKILL.md](github-stacked-prs/SKILL.md) | Stacked PR workflow using `gh-stack` |

---

## Credits

- **Josiah (Josiah Danielle Gallenero)** — `engineering-skills`, `frontend-design`, `web-backend-engineering`, `mobile-engineering`, and `josiah-dev-skills` orchestrator (`SKILL.md`).
- **Cloudflare** ([`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill)) — `security-audit`, extended locally with multi-stack website-safety checks and automated validators.
- **Supabase** ([`supabase/agent-skills`](https://github.com/supabase/agent-skills)) — `supabase`, `supabase-postgres-best-practices`, and `supabase-realtime-data` (auto-activated when Supabase is used).
- **Proyecto 26** ([`proyecto26/github-skills`](https://github.com/proyecto26/github-skills)) — `github-writing-templates` and `github-stacked-prs` (MIT).
