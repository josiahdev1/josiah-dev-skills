# Josiah Dev Skills (`josiah-dev-skills`)

A unified, local-first suite of modular agent skills, architecture standards, GitHub workflow templates, and Cloudflare-driven security audit validators for **all web development, mobile engineering, and full-stack/multi-stack projects**—spanning **Next.js, React, Vue, Svelte, Laravel/PHP, Node.js/Express/NestJS, Python/FastAPI/Django, ASP.NET Core, React Native/Expo, Flutter, iOS/Android, PostgreSQL, MySQL, MongoDB, and Supabase**.

Designed for **Antigravity, Claude Code, OpenAI Codex, OpenCode, Cursor**, and any coding agent that supports the [Agent Skills](https://agentskills.io/) specification (`SKILL.md`). Zero Docker and zero private repositories required.

---

## Mode-Selectable Copy-Paste Prompt (Antigravity, Claude Code, Codex, OpenCode, Cursor)

Choose your `MODE` below (`SECURITY_AUDIT_ONLY` is the default), then paste directly into your AI coding agent in any web, mobile, or full-stack repository:

```text
MODE = SECURITY_AUDIT_ONLY
# Options:
#   SECURITY_AUDIT_ONLY      -> Full-system security audit & hardening + docs/ reports (auto-includes Supabase security checks if Supabase is detected)
#   FULL_STACK_WITH_SUPABASE -> Full engineering, UI/mobile/backend, security audit, and Supabase/Postgres/Realtime skills
#   FULL_STACK_ANY_STACK     -> Full engineering, UI/mobile/backend, security audit, and GitHub workflow skills for any stack (Supabase optional)

1. Local-First Setup (No Docker): Ensure `josiah-dev-skills` (https://github.com/josiahdev1/skills) and the latest upstream Cloudflare `security-audit` skill (https://github.com/cloudflare/security-audit-skill) are available locally (check `.agent/skills`, `.claude/skills`, `.agents/skills`, `.cursor/skills`, or install via `npx skills add josiahdev1/skills` / `npx github:josiahdev1/skills --install .agent/skills`).
2. Read the root `SKILL.md` orchestrator first and load all sub-skills matching `MODE` and this project's detected stack:
   - `security-audit/SKILL.md` (Cloudflare-driven full-system audit: auth, sessions, OTPs, CSRF, cookie flags, rate limits, IDOR/RBAC, mass assignment, SQL/NoSQL/command injection, XSS/SVG/HTML/exports, SSRF/open redirects, secrets/`.env`/client-bundle exposure, security headers/CORS, error leaks, dependency advisories).
   - `engineering-skills/SKILL.md`, `web-backend-engineering/SKILL.md`, `frontend-design/SKILL.md`, `mobile-engineering/SKILL.md` (active in FULL_STACK_* modes, and for architectural/boundary reference during audits).
   - `supabase/SKILL.md`, `supabase-postgres-best-practices/SKILL.md`, `supabase-realtime-data/SKILL.md` (automatically activated whenever Supabase is detected in the project; skipped on non-Supabase projects).
   - `github-writing-templates/SKILL.md` and `github-stacked-prs/SKILL.md` for concise PR descriptions, TDDs/RFCs, issues, and stacked PRs.
3. Map real routes, APIs, controllers/Server Actions, middleware, auth/session/OTP flows, database queries, storage/realtime channels, and UI/mobile components directly from source code (never hardcode synthetic targets).
4. In `SECURITY_AUDIT_ONLY` (or audit phases), write structured reports to `docs/SECURITY_AUDIT_REPORT.md`, `docs/FINDINGS_DETAIL.md`, and `docs/NEEDS_VALIDATION.md`, fix confirmed vulnerabilities cleanly, and verify typecheck, lint, tests, and production build pass with zero errors.

Task: <DESCRIBE YOUR AUDIT, FEATURE, FIX, OR REFACTOR HERE>
```

---

## Skill Catalog

| Skill | Entry Point | Focus & Stack Coverage | Activation | Author / Upstream |
| :--- | :--- | :--- | :--- | :--- |
| **`josiah-dev-skills`** | [SKILL.md](SKILL.md) | Master orchestrator, mode routing & cross-stack invariants | Always first | **Josiah** (Josiah Danielle Gallenero) |
| **`engineering-skills`** | [engineering-skills/SKILL.md](engineering-skills/SKILL.md) | Universal full-stack architecture, API/server security, validation, testing, CI/CD & performance | All stacks | **Josiah** (Josiah Danielle Gallenero) |
| **`frontend-design`** | [frontend-design/SKILL.md](frontend-design/SKILL.md) | UI/UX craft, responsive web & mobile layouts, WCAG accessibility, Tailwind CSS v4 (OKLCH) & `shadcn/ui` | Web & mobile UI | **Josiah** (Josiah Danielle Gallenero) |
| **`web-backend-engineering`** | [web-backend-engineering/SKILL.md](web-backend-engineering/SKILL.md) | APIs, auth/sessions, rate limiting, caching, servers & multi-stack backends (Next.js, React, Vue, Svelte, Laravel/PHP, Node/NestJS, Python/FastAPI, ASP.NET Core, SQL/MySQL/Postgres/MongoDB) | Web & backend | **Josiah** (Josiah Danielle Gallenero) |
| **`mobile-engineering`** | [mobile-engineering/SKILL.md](mobile-engineering/SKILL.md) | Mobile apps (React Native / Expo, Flutter, iOS/Android), offline/local state, Keychain/Keystore, deep links, permissions, hardware APIs & mobile builds | Mobile apps | **Josiah** (Josiah Danielle Gallenero) |
| **`security-audit`** | [security-audit/SKILL.md](security-audit/SKILL.md) | Cloudflare-driven 6-phase defensive security audit, 14 threat handbooks, website/system safety checklist, `.cjs` scanners/validators & `docs/` reports | All stacks | **Cloudflare** ([`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill)) + local extensions |
| **`supabase`** | [supabase/SKILL.md](supabase/SKILL.md) | Supabase Auth (`@supabase/ssr`), RLS/Storage security checklist, CLI, MCP, migrations & debugging | Auto when Supabase detected | **Supabase** ([`supabase/agent-skills`](https://github.com/supabase/agent-skills)) |
| **`supabase-postgres-best-practices`** | [supabase-postgres-best-practices/SKILL.md](supabase-postgres-best-practices/SKILL.md) | 30+ prioritized Postgres rules: FK/composite/partial indexing, RLS performance, connection pooling, pagination, locking & `EXPLAIN ANALYZE` | Auto when Supabase/Postgres detected | **Supabase** ([`supabase/agent-skills`](https://github.com/supabase/agent-skills)) |
| **`supabase-realtime-data`** | [supabase-realtime-data/SKILL.md](supabase-realtime-data/SKILL.md) | Authorized Realtime channels (`postgres_changes`, Broadcast, Presence), RLS filters, `@supabase/ssr` helpers & graceful fallbacks | Auto when Supabase Realtime detected | **Supabase** ([`supabase/agent-skills`](https://github.com/supabase/agent-skills)) + local extensions |
| **`github-writing-templates`** | [github-writing-templates/SKILL.md](github-writing-templates/SKILL.md) | 6 concise GitHub templates & style rules for PR descriptions, TDDs/RFCs, bug reports, feature requests & tickets | PRs, issues & specs | **Proyecto 26** ([`proyecto26/github-skills`](https://github.com/proyecto26/github-skills)) |
| **`github-stacked-prs`** | [github-stacked-prs/SKILL.md](github-stacked-prs/SKILL.md) | Step-by-step stacked PR workflow using GitHub's official `gh-stack` CLI extension | Stacked PRs | **Proyecto 26** ([`proyecto26/github-skills`](https://github.com/proyecto26/github-skills)) |

---

## Local-First CLI Install & Auto-Detection

All skills work locally with zero Docker containers and zero private repositories.

### Option 1: CLI Auto-Install (`npx skills` or `npx github:`)
```bash
# Install via the Agent Skills CLI (Antigravity, Claude Code, Codex, OpenCode, Cursor)
npx skills add josiahdev1/skills

# Or run the built-in zero-dependency installer directly from GitHub
npx github:josiahdev1/skills --install .agent/skills
```

### Option 2: Project-Local Git Clone
```bash
# Antigravity
git clone https://github.com/josiahdev1/skills.git .agent/skills

# Claude Code / OpenCode / Codex / Cursor
git clone https://github.com/josiahdev1/skills.git .claude/skills
```

### Option 3: Global Machine-Wide Installation
Copy the individual skill folders into your global skills directory so every workspace auto-detects them:
- **Antigravity (Windows)**: `%USERPROFILE%\.gemini\config\skills\`
- **Antigravity (macOS/Linux)**: `~/.gemini/config/skills/`
- **Claude Code / Codex / OpenCode / Cursor**: `~/.claude/skills/`, `~/.agents/skills/`, or `~/.cursor/skills/`

---

## Running Validators, Tests & Scanners

Requires **Node.js >= 18**. No `npm install` or Docker required.

```bash
# 1. Run the full repository validation suite (frontmatter, links, secret/hygiene checks, workflow YAML, syntax, and all audit tests)
npm run validate
# or directly:
node scripts/validate-skills.cjs

# 2. Run the security-audit unified runner (internal regression tests + service-role quarantine + schema/ledger fixtures)
npm run audit
# or directly:
node security-audit/audit-all.cjs

# 3. Validate real audit artifacts from any target project
node security-audit/audit-all.cjs path/to/findings.json path/to/coverage-ledger.json

# 4. Scan any web/backend codebase (Next.js, Laravel, Django, Express, React SPA) for stack profile & security hotspots
node security-audit/engine-scanner.cjs path/to/target-project
```

---

## Keeping Skills Updated

### Automatic Upstream Sync (Cloudflare `security-audit`)
The workflow [.github/workflows/sync-cloudflare-security-audit.yml](.github/workflows/sync-cloudflare-security-audit.yml) automatically syncs [`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill) (`main`) into `security-audit/` every Monday at `00:00 UTC` (or manually via **Actions → Sync Cloudflare Security Audit Skill → Run workflow**).

- **Safe by default**: Preserves `security-audit/templates/`, `security-audit/audit-all.cjs`, `security-audit/engine-scanner.cjs`, `security-audit/README.md`, the companion section of `security-audit/SKILL.md`, and all sibling skill directories.
- **PR-gated**: Runs `node scripts/validate-skills.cjs` and opens a Pull Request instead of pushing directly to `main`.

> **Note**: In GitHub **Settings → Actions → General → Workflow permissions**, enable **Allow GitHub Actions to create and approve pull requests**.

### Manual Upstream Sync (`Cloudflare`, `Supabase`, & `Proyecto 26`)
```bash
# 1. Sync Cloudflare security-audit-skill into a branch
git fetch https://github.com/cloudflare/security-audit-skill.git main
git checkout -b chore/sync-cloudflare-security-audit

# 2. Pull latest Supabase agent-skills references
git clone --depth 1 https://github.com/supabase/agent-skills.git /tmp/supabase-agent-skills

# 3. Always validate before committing
node scripts/validate-skills.cjs
```

---

## Credits & Attribution

- **Josiah (Josiah Danielle Gallenero)** — Creator and maintainer of `engineering-skills`, `frontend-design`, `web-backend-engineering`, `mobile-engineering`, the root `josiah-dev-skills` orchestrator (`SKILL.md`), CLI/validation scripts, and local multi-stack extensions.
- **Cloudflare** ([`https://github.com/cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill)) — Upstream source of `security-audit` (6-phase audit methodology, 14 threat handbooks, JSON schema, and coverage-ledger/findings validators), extended locally with website/system safety checklists, enterprise templates, and Windows-safe runner support.
- **Supabase** ([`https://github.com/supabase/agent-skills`](https://github.com/supabase/agent-skills)) — Upstream source of `supabase`, `supabase-postgres-best-practices`, and the foundation for `supabase-realtime-data`.
- **Proyecto 26** ([`https://github.com/proyecto26/github-skills`](https://github.com/proyecto26/github-skills)) — Upstream MIT-licensed source of `github-writing-templates` and `github-stacked-prs`.
