# Next.js + Supabase Agent Skills Repository

A unified, production-ready repository of agent skills, security audit handbooks, and automated validators for building, optimizing, and auditing **Next.js (App Router / RSC / Server Actions / Route Handlers)** and **Supabase (Auth / Postgres / RLS / Storage / Realtime)** applications.

All skills from `iloilo-golf-club/.agent/skills` (`engineering-skills`, `frontend-design`, `security-audit`, `supabase`, `supabase-postgres-best-practices`, and `supabase-realtime-data`) are consolidated here under a single master orchestrator ([SKILL.md](SKILL.md)) and validated for zero broken links, valid frontmatter, and passing regression tests.

---

## Copy-Paste Prompt for Antigravity (GitHub Link Access)

Replace `<YOUR_GITHUB_REPO_URL>` (and optionally `<BRANCH>`, defaulting to `main`) with your GitHub repository URL, then paste this prompt directly into Antigravity when working on any Next.js + Supabase project:

```text
Before making any code changes or running a security audit on this repository, fetch and read the Next.js + Supabase agent skills repository at:
<YOUR_GITHUB_REPO_URL> (branch: main)

1. Clone or read the repository (for example into a temporary or `.agent/skills` directory if not already installed locally) and inspect its root `SKILL.md` orchestrator first.
2. Based on the routing table in `SKILL.md`, read the relevant sub-skill `SKILL.md` files and reference guides before implementing or auditing:
   - `engineering-skills/SKILL.md` for Next.js App Router, Server/Client boundaries, Server Actions, Route Handlers, Zod validation, RBAC, secrets, redirects, headers, and CSRF/session handling.
   - `frontend-design/SKILL.md` for `.tsx` UI components, Tailwind CSS v4 (OKLCH tokens), `shadcn/ui`, and responsive zero-CLS layouts.
   - `supabase/SKILL.md` for Supabase Auth (`@supabase/ssr`, `getUser()`), Storage policies, CLI/MCP workflows, migrations, and security checklist traps.
   - `supabase-postgres-best-practices/SKILL.md` (and `references/*.md`) for Postgres schema design, RLS (`USING` / `WITH CHECK`, `(select auth.uid())`), FK/composite/partial indexes, N+1 prevention, pagination, connection pooling, and transactions.
   - `supabase-realtime-data/SKILL.md` for authorized Realtime channels, subscription filters, RLS-backed publications, and SSR client helpers.
   - `security-audit/SKILL.md` (and its threat handbooks + `.cjs` scripts) for defensive vulnerability reviews, service-role key quarantine checks, `findings.json` / `coverage-ledger.json` validation, `needs_validation` tracking, and structured `docs/` audit reports.
3. Apply all applicable rules and invariants from those skills to this Next.js + Supabase codebase, and verify changes before finishing.

Task: <DESCRIBE YOUR FEATURE, FIX, OR SECURITY AUDIT HERE>
```

---

## Directory Map

```text
skills/
├── SKILL.md                                  # Master orchestrator & task routing matrix
├── README.md                                 # Documentation & Antigravity copy-paste prompt
├── package.json                              # Unified npm validation & audit scripts
├── .gitignore                                # Excludes node_modules, .env*, temp artifacts
├── scripts/
│   └── validate-skills.cjs                   # Validates frontmatter, links, secret hygiene & audit suites
├── engineering-skills/
│   └── SKILL.md                              # Next.js App Router, Server Actions, Edge, RBAC, CI/CD, testing
├── frontend-design/
│   └── SKILL.md                              # Next.js 16, Tailwind CSS v4 (OKLCH), shadcn/ui, responsive rules
├── security-audit/
│   ├── SKILL.md                              # 6-phase defensive security audit workflow
│   ├── README.md                             # Security audit toolkit & enterprise engine overview
│   ├── audit-all.cjs                         # Unified audit runner (65 tests + secret scan + schema/ledger validators)
│   ├── engine-scanner.cjs                    # Codebase stack/hotspot scanner & migration blueprint generator
│   ├── validate-findings.cjs                 # Validates findings.json against report-schema.json
│   ├── validate-findings.test.cjs            # Regression tests for findings validator
│   ├── validate-coverage-ledger.cjs          # Validates coverage-ledger.json invariants
│   ├── validate-coverage-ledger.test.cjs     # Regression tests for coverage ledger validator
│   ├── report-schema.json                    # JSON Schema for findings.json
│   ├── *.md                                  # 14 threat vector & methodology handbooks
│   └── templates/
│       └── next-supabase-enterprise-engine/  # Reusable enterprise blueprint, docs & scripts
├── supabase/
│   ├── SKILL.md                              # Supabase Auth, RLS checklist, CLI, MCP, migrations & debugging
│   ├── assets/                               # Issue templates
│   └── references/                           # Skill feedback guide
├── supabase-postgres-best-practices/
│   ├── SKILL.md                              # Prioritized Postgres performance, RLS & schema guide
│   ├── CHANGELOG.md                          # Version history
│   └── references/                           # 30+ SQL rule files (indexes, RLS, pooling, locking, pagination, EXPLAIN)
└── supabase-realtime-data/
    └── SKILL.md                              # Authorized Realtime channels, subscription filters & @supabase/ssr setup
```

---

## Coverage Highlights

- **Next.js App & Edge Boundaries**: React Server Components by default, leaf `"use client"` isolation, `supabase.auth.getUser()` verification in Server Actions and Route Handlers, Zod input validation, RBAC via `app_metadata` or database roles (never `user_metadata`), `NEXT_PUBLIC_*` vs. server-only secret quarantine (`SUPABASE_SERVICE_ROLE_KEY`), relative-path open-redirect checks, XSS/CSP, and `@supabase/ssr` cookie session refresh + global sign-out.
- **Supabase Postgres, RLS & Realtime**: Strict RLS (`USING` + `WITH CHECK`, `TO authenticated`, `(select auth.uid())`), avoiding `SECURITY DEFINER` and view RLS bypasses, foreign-key/composite/partial indexing, N+1 avoidance, keyset pagination, connection pooling and idle timeouts, short atomic transactions/upserts, and RLS-backed Realtime publications with explicit subscription filters and channel cleanup.
- **Security Audit & Verification Pipeline**: 14 threat handbooks, deterministic coverage ledger, JSON Schema validation for `findings.json`, strict `needs_validation` discipline (no severity on unverified hypotheses), `SUPABASE_SERVICE_ROLE_KEY` quarantine scanning, and structured reporting (`REPORT.md`, `FINDINGS-DETAIL.md`, `NEEDS-VALIDATION.md`, or `docs/` reports).

---

## Installing / Linking into a Next.js + Supabase Project

### Option 1: Project-Local Installation (Recommended for Teams)
Copy the skill folders into your Next.js project's `.agent/skills/` directory (or add this repository as a Git submodule):

```bash
# Clone directly into .agent/skills (or copy selected folders)
git clone <YOUR_GITHUB_REPO_URL> .agent/skills
```

### Option 2: Global Antigravity Installation
Copy the individual skill directories into your global Antigravity skills folder (`~/.gemini/config/skills/` on macOS/Linux or `%USERPROFILE%\.gemini\config\skills\` on Windows) so they are available across every workspace.

### Option 3: On-Demand via GitHub Prompt
Paste the [Copy-Paste Prompt for Antigravity](#copy-paste-prompt-for-antigravity-github-link-access) above with your GitHub repository URL.

---

## Running Validators, Tests & Scanners

Requires **Node.js >= 18**. No external `npm install` or Docker container is required.

```bash
# 1. Run the full repository validation suite (frontmatter, links, secret hygiene, and all audit tests)
npm run validate
# or directly:
node scripts/validate-skills.cjs

# 2. Run the security-audit unified runner (65 regression tests + quarantine scan + schema/ledger fixtures)
npm run audit
# or directly:
node security-audit/audit-all.cjs

# 3. Validate real audit artifacts from a target project
node security-audit/audit-all.cjs path/to/findings.json path/to/coverage-ledger.json

# 4. Scan a Next.js + Supabase (or legacy) codebase for stack profile, hotspots & migration blueprints
node security-audit/engine-scanner.cjs path/to/target-project
```
