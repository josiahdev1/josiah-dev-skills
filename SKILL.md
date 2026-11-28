---
name: next-supabase-skills
description: "Master orchestrator skill for building, optimizing, and security-auditing Next.js + Supabase applications. Automatically routes tasks to the specialized engineering, frontend UI, Supabase platform, Postgres/RLS performance, Realtime, and defensive security audit skills in this repository."
---

# Next.js + Supabase Engineering & Security Skills Orchestrator

This repository is a unified collection of specialized agent skills for **Next.js (App Router, RSC, Server Actions, Route Handlers, Edge/Middleware)** and **Supabase (Auth, Postgres, RLS, Storage, Realtime, Edge Functions)**.

When working on any Next.js + Supabase codebase, read this routing guide first and load every sub-skill that applies to the task.

---

## Skill Routing Matrix

| Task / Trigger | Primary Skill | Companion Skills |
| :--- | :--- | :--- |
| Full-stack architecture, Server vs. Client Components, Server Actions, Route Handlers, auth/RBAC, Zod validation, secrets, redirects, headers/CSRF, CI/CD, testing | [engineering-skills/SKILL.md](engineering-skills/SKILL.md) | [supabase/SKILL.md](supabase/SKILL.md), [security-audit/SKILL.md](security-audit/SKILL.md) |
| `.tsx` UI components, pages, layouts, card grids, forms, dashboards, Tailwind CSS v4 (OKLCH tokens), `shadcn/ui`, responsive zero-CLS skeletons | [frontend-design/SKILL.md](frontend-design/SKILL.md) | [engineering-skills/SKILL.md](engineering-skills/SKILL.md) |
| Supabase Auth (`@supabase/ssr`, cookies, `getUser()`, JWT claims), Storage policies, CLI/MCP workflows, migrations, debugging Supabase errors | [supabase/SKILL.md](supabase/SKILL.md) | [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) |
| Postgres schema design, migrations, RLS (`USING` / `WITH CHECK`), B-Tree/GIN/partial/composite/FK indexes, N+1 queries, pagination, connection pooling, transactions, `EXPLAIN ANALYZE` | [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) | [supabase/SKILL.md](supabase/SKILL.md) |
| Supabase Realtime (`postgres_changes`, Broadcast, Presence), authorized channel/subscription filters, SSR client helpers, reconnect & fallback handling | [supabase-realtime-data/SKILL.md](supabase-realtime-data/SKILL.md) | [supabase/SKILL.md](supabase/SKILL.md), [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) |
| Security review, vulnerability hunting, pen-test workflow, service-role quarantine scan, `findings.json` / `coverage-ledger.json` validation, `docs/` audit reports, `needs_validation` tracking | [security-audit/SKILL.md](security-audit/SKILL.md) | [supabase/SKILL.md](supabase/SKILL.md), [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md), [engineering-skills/SKILL.md](engineering-skills/SKILL.md) |

---

## Core Next.js + Supabase Invariants (Always Enforce)

### 1. Next.js App & Edge Boundaries
- **Server-first architecture**: Default to React Server Components. Isolate browser-only APIs and interactivity into leaf `"use client"` components.
- **Server-side auth & validation**: Every Server Action and Route Handler must authenticate via `await supabase.auth.getUser()` (never trust unverified `getSession()` on the server), enforce RBAC from `app_metadata` or database roles (never user-editable `user_metadata`), and validate all inputs with Zod.
- **Secret quarantine**: Only publishable/public values may use `NEXT_PUBLIC_*`. `SUPABASE_SERVICE_ROLE_KEY` and other server secrets must never be imported into client components, shared browser bundles, or exposed to the client.
- **Web security**: Prevent open redirects by restricting `next` / `redirectTo` targets to relative allowlisted paths; prevent XSS by avoiding unsafe HTML injection and enforcing strict CSP/security headers; rely on Next.js Server Action origin checks and `@supabase/ssr` HTTP-only cookies with `signOut({ scope: "global" })` where full session revocation is required.

### 2. Supabase Postgres, RLS & Realtime
- **Mandatory RLS**: Enable Row-Level Security on every exposed table. Pair `TO authenticated` with ownership/tenant predicates in `USING`, and always specify both `USING` and `WITH CHECK` on `UPDATE` policies. Wrap `auth.uid()` in `(select auth.uid())` for query-plan caching.
- **Avoid RLS bypass traps**: Use `SECURITY INVOKER` for views (`WITH (security_invoker = true)`) and functions by default; avoid deprecated `auth.role()` checks and overly permissive `USING (true)` policies.
- **Database performance & reliability**: Index foreign keys and frequent filter/sort columns (composite and partial indexes), eliminate N+1 queries, use cursor/keyset pagination for large datasets, configure connection pooling and idle timeouts, and keep transactions/upserts short and atomic.
- **Authorized Realtime**: Enforce RLS on publication tables, scope subscriptions with explicit filters (e.g., `tenant_id=eq.<id>` or `user_id=eq.<id>`), clean up channels on unmount, and fall back gracefully to SSR data.

### 3. Security Audit & Verification Pipeline
- Run the automated validation suite from [security-audit/audit-all.cjs](security-audit/audit-all.cjs) (and [security-audit/engine-scanner.cjs](security-audit/engine-scanner.cjs) when assessing a host repository).
- In full audit mode, follow the six-phase source-grounded workflow in [security-audit/SKILL.md](security-audit/SKILL.md), validate `findings.json` and `coverage-ledger.json`, track unverified hypotheses strictly as `needs_validation` (never assigning severity to unverified items), and emit structured audit reports (`REPORT.md`, `FINDINGS-DETAIL.md`, `NEEDS-VALIDATION.md`, or project `docs/` security reports when requested).
