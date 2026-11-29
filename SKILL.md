---
name: josiah-dev-skills
description: "Josiah Dev Skills (josiah-dev-skills) — Master orchestrator skill for web development, mobile engineering, multi-stack backend engineering, UI/UX design, GitHub PR/spec workflows, Supabase/Postgres, and defensive security auditing. Automatically routes tasks across Next.js, React, Vue, Svelte, Laravel/PHP, Node.js/NestJS, Python/FastAPI, ASP.NET Core, React Native/Expo, SQL/NoSQL, and Supabase."
metadata:
  author: "Josiah Danielle Gallenero (Josiah)"
  repository: "https://github.com/josiahdev1/skills"
---

# Josiah Dev Skills (`josiah-dev-skills`) — Master Orchestrator

> **Maintainer:** Josiah Danielle Gallenero (**Josiah**) · **Repository:** `https://github.com/josiahdev1/skills`

This repository is a unified, local-first suite of agent skills for **all web development, mobile development, backend/API engineering, database/Supabase optimization, GitHub workflows, and defensive security auditing** across modern tech stacks (**Next.js, React, Vue, Svelte, Laravel/PHP, Node.js/Express/NestJS, Python/FastAPI/Django, ASP.NET Core, React Native/Expo, Flutter, iOS/Android, PostgreSQL, MySQL, MongoDB, and Supabase**).

When working on any repository, read this routing guide first and load every sub-skill that applies to the task.

> **Conditional Supabase Activation:** Load `supabase`, `supabase-postgres-best-practices`, and `supabase-realtime-data` **automatically whenever the target project uses Supabase** (e.g., `@supabase/supabase-js`, `@supabase/ssr`, `supabase/config.toml`, or Supabase env vars). They are **never required** on non-Supabase projects.

## Execution Modes

- **`MODE = SECURITY_AUDIT_ONLY` (Default for audits)**: Load [security-audit/SKILL.md](security-audit/SKILL.md) to audit and harden the full system (auth, sessions, OTPs, CSRF, cookies, rate limits, IDOR/RBAC, mass assignment, SQL/NoSQL/command injection, XSS/exports, SSRF/redirects, secrets/client bundles, headers/CORS, error leaks, dependencies) and emit structured `docs/` reports (`docs/SECURITY_AUDIT_REPORT.md`, `docs/FINDINGS_DETAIL.md`, `docs/NEEDS_VALIDATION.md`). Auto-include the Supabase skills if Supabase is detected.
- **`MODE = FULL_STACK_WITH_SUPABASE`**: Activate `engineering-skills`, `frontend-design`, `web-backend-engineering` (and `mobile-engineering` if mobile), `security-audit`, plus `supabase`, `supabase-postgres-best-practices`, and `supabase-realtime-data`.
- **`MODE = FULL_STACK_ANY_STACK`**: Activate `engineering-skills`, `frontend-design`, `web-backend-engineering`, `mobile-engineering` (for mobile apps), `security-audit`, and GitHub workflow skills (`github-writing-templates`, `github-stacked-prs`) for any web/mobile stack—activating Supabase skills only if Supabase is present.

---

## Skill Routing Matrix

| Task / Trigger | Primary Skill | Companion Skills |
| :--- | :--- | :--- |
| Universal full-stack engineering, architecture, Server/Client boundaries, API security, Zod/schema validation, RBAC, secrets, redirects, CI/CD, testing | [engineering-skills/SKILL.md](engineering-skills/SKILL.md) | [web-backend-engineering/SKILL.md](web-backend-engineering/SKILL.md), [security-audit/SKILL.md](security-audit/SKILL.md) |
| Multi-stack web & backend APIs (Next.js, React, Vue, Svelte, Laravel/PHP, Node/NestJS, Python/FastAPI, ASP.NET Core, REST/RPC/GraphQL, SQL/MySQL/Postgres/MongoDB, auth/sessions, caching, queues, rate limiting) | [web-backend-engineering/SKILL.md](web-backend-engineering/SKILL.md) | [engineering-skills/SKILL.md](engineering-skills/SKILL.md), [security-audit/SKILL.md](security-audit/SKILL.md) |
| Mobile apps (React Native / Expo, Flutter, iOS, Android, offline/local state, Keychain/Keystore, deep links, camera/GPS/permissions, hardware APIs, 60/120fps performance, release builds) | [mobile-engineering/SKILL.md](mobile-engineering/SKILL.md) | [frontend-design/SKILL.md](frontend-design/SKILL.md), [security-audit/SKILL.md](security-audit/SKILL.md) |
| UI/UX architecture, responsive web & mobile layouts, WCAG accessibility, design tokens, Tailwind CSS v4 (OKLCH), `shadcn/ui`, zero-CLS skeletons | [frontend-design/SKILL.md](frontend-design/SKILL.md) | [engineering-skills/SKILL.md](engineering-skills/SKILL.md), [mobile-engineering/SKILL.md](mobile-engineering/SKILL.md) |
| Defensive security reviews, vulnerability hunting, pen-test workflow, service-role quarantine scan, `findings.json` / `coverage-ledger.json` validation, `needs_validation` tracking, `docs/` audit reports | [security-audit/SKILL.md](security-audit/SKILL.md) | [engineering-skills/SKILL.md](engineering-skills/SKILL.md), [web-backend-engineering/SKILL.md](web-backend-engineering/SKILL.md), [supabase/SKILL.md](supabase/SKILL.md) |
| Supabase Auth (`@supabase/ssr`, cookies, `getUser()`, JWT claims), Storage policies, CLI/MCP workflows, migrations, debugging Supabase errors | [supabase/SKILL.md](supabase/SKILL.md) | [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) |
| Postgres schema design, migrations, RLS (`USING` / `WITH CHECK`), FK/composite/partial indexes, N+1 queries, pagination, connection pooling, transactions, `EXPLAIN ANALYZE` | [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) | [supabase/SKILL.md](supabase/SKILL.md) |
| Supabase Realtime (`postgres_changes`, Broadcast, Presence), authorized channel/subscription filters, SSR client helpers, reconnect & fallback handling | [supabase-realtime-data/SKILL.md](supabase-realtime-data/SKILL.md) | [supabase/SKILL.md](supabase/SKILL.md), [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) |
| Drafting PR descriptions, TDDs/RFCs/design docs, bug reports, feature requests, engineering tickets, or `.github/` issue/PR templates | [github-writing-templates/SKILL.md](github-writing-templates/SKILL.md) | [github-stacked-prs/SKILL.md](github-stacked-prs/SKILL.md) |
| Splitting large changes into small, dependent stacked PRs using `gh-stack` | [github-stacked-prs/SKILL.md](github-stacked-prs/SKILL.md) | [github-writing-templates/SKILL.md](github-writing-templates/SKILL.md) |

---

## Cross-Stack Engineering & Security Invariants

1. **Server, Edge & API Boundaries**: Authenticate every protected endpoint/action server-side, enforce object/tenant-level authorization (BOLA/IDOR prevention), validate all inputs with strict schemas, quarantine secrets from client/mobile bundles, and prevent SQL/NoSQL injection, XSS, CSRF, SSRF, and open redirects.
2. **Mobile & Local Data Safety**: Store auth tokens strictly in hardware-backed secure storage (Keychain / Keystore / `expo-secure-store`), validate all deep links and WebView origins, request device permissions just-in-time, and keep animations/lists smooth on the UI thread.
3. **Database, RLS & Realtime Integrity**: Enable strict Row-Level Security (`USING` + `WITH CHECK`, `(select auth.uid())`) on exposed Supabase/Postgres tables, index foreign keys and query paths, avoid N+1 queries, scope Realtime subscriptions with RLS + explicit filters, and clean up channels on unmount.
4. **Defensive Audit Discipline**: Run [security-audit/audit-all.cjs](security-audit/audit-all.cjs) and [security-audit/engine-scanner.cjs](security-audit/engine-scanner.cjs) where applicable; keep `needs_validation` items ungraded (no severity) until verified by bounded local/source evidence.
