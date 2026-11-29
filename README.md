# josiah-dev-skills

Modular web, mobile, full-stack, and website security audit skills installed locally on any machine (no Docker, automatic stack & Supabase detection)—for **Antigravity, Claude Code, OpenCode, Codex, Cursor**, and any AI coding agent.

---

## How to Use (Copy & Paste)

1. Click the **Copy** icon on the prompt box below.
2. Open your project in **Antigravity, Claude Code, OpenCode, Codex, or Cursor** and paste it.
3. The agent automatically installs `https://github.com/josiahdev1/skills` + Cloudflare's `security-audit-skill`, writes security reports + a report-only UI/UX audit into `docs/reports/`, fixes only confirmed security vulnerabilities (without touching UI/UX or styling), verifies your build/tests, and summarizes both the fixed security issues and reported UI/UX issues.

```text
Install & run https://github.com/josiahdev1/skills (and sync Cloudflare's https://github.com/cloudflare/security-audit-skill) locally in this workspace—no Docker.

1. Auto-Install & Sync Locally: Check your local agent skills path (`.agent/skills`, `.claude/skills`, `.agents/skills`, `.cursor/skills`, or global skills folder). Install or sync `https://github.com/josiahdev1/skills` and `https://github.com/cloudflare/security-audit-skill` locally if missing or outdated—do not ask me to run manual commands first.
2. Auto-Detect Stack & Load Skills: Inspect the workspace directly to detect whether this project is web, mobile, backend, or full-stack (and whether Supabase is used). Read the root `SKILL.md` orchestrator first, then load all matching sub-skill `SKILL.md` files automatically—do not ask me to describe the stack or files.
3. Full Security & Vulnerability Audit (`docs/reports/`): Audit the real source code end-to-end (routes, APIs, controllers/Server Actions, middleware, auth/sessions/OTPs/CSRF/cookies/rate limits, access control/IDOR/RBAC/mass assignment, SQL/NoSQL/command/template injection, XSS/SVG/HTML/exports, SSRF/open redirects, secrets/`.env`/client-bundle exposure, security headers/CORS, error/stack-trace leaks, dependency advisories, and Supabase RLS/`service_role`/Storage/Realtime checks when Supabase is present). Write structured reports to:
   - `docs/reports/SECURITY_AUDIT_REPORT.md`
   - `docs/reports/FINDINGS_DETAIL.md`
   - `docs/reports/NEEDS_VALIDATION.md`
4. Report-Only UI/UX Audit (`docs/reports/UI_UX_AUDIT_REPORT.md`): Inspect the frontend/mobile UI against `frontend-design/SKILL.md` (responsive layout/overflow, WCAG accessibility, semantic tokens/contrast, zero-CLS skeletons, component craft, mobile safe areas) and document all findings in `docs/reports/UI_UX_AUDIT_REPORT.md`. **STRICTLY REPORT-ONLY: do NOT modify any UI/UX, layout, component styling, or CSS code.**
5. Auto-Fix Confirmed Security Vulnerabilities Only: Read `docs/reports/` and fix ONLY confirmed security vulnerabilities cleanly in the source code (preserving intended functionality and leaving all UI/UX and styling untouched).
6. Verify & Summarize: Run typecheck, lint, tests, and production build until all pass with zero errors, then display a clear summary of BOTH (a) all fixed security issues with file paths and verification results, and (b) all reported UI/UX issues from `docs/reports/UI_UX_AUDIT_REPORT.md` in your final response.
```

---

## Included Skills

| Skill | Focus |
| :--- | :--- |
| [SKILL.md](SKILL.md) | Master orchestrator (`josiah-dev-skills`) & automatic stack routing |
| [engineering-skills/SKILL.md](engineering-skills/SKILL.md) | Full-stack architecture, security boundaries, validation, testing & CI/CD |
| [frontend-design/SKILL.md](frontend-design/SKILL.md) | UI/UX, responsive web & mobile layouts, WCAG accessibility, Tailwind v4 & `shadcn/ui` |
| [web-backend-engineering/SKILL.md](web-backend-engineering/SKILL.md) | APIs, auth/sessions, rate limiting, caching, servers & multi-stack backends |
| [mobile-engineering/SKILL.md](mobile-engineering/SKILL.md) | React Native/Expo, Flutter, iOS/Android, offline/local state, permissions, hardware & builds |
| [security-audit/SKILL.md](security-audit/SKILL.md) | Cloudflare-driven 6-phase security audit, 14 threat handbooks, website-safety checks & `docs/reports/` output |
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
