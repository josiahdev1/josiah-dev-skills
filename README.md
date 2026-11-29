# josiah-dev-skills

Modular web, mobile, full-stack, and website security audit skills installed locally on any machine (no Docker, automatic stack & Supabase detection)—for **Antigravity, Claude Code, OpenCode, Codex, Cursor**, and any AI coding agent.

---

## How to Use (Copy & Paste)

1. Click the **Copy** icon on either **Run A (Audit & Reports Only)** or **Run B (Fix Confirmed Issues Only)** below.
2. Replace `<COMMIT_SHA_OR_TAG>` with a pinned commit SHA or release tag (never track an unpinned default branch for security tooling).
3. Open your project in **Antigravity, Claude Code, OpenCode, Codex, or Cursor** and paste it.

> **Warning:** `docs/reports/` is listed in `.gitignore` — **do not commit `docs/reports/` to a public repository**, as security findings and exploit scenarios should remain private until remediated.

### Run A — Audit & Reports Only (Read-Only on Source Code)

```text
Install & run https://github.com/josiahdev1/skills@<COMMIT_SHA_OR_TAG> (and Cloudflare's https://github.com/cloudflare/security-audit-skill@c1c8a8c) locally in this workspace—no Docker. Do NOT modify application source code in Run A.

1. Pinned Local Install & Script Review: Check your local agent skills path (`.agent/skills`, `.claude/skills`, `.agents/skills`, `.cursor/skills`, or global skills folder). Install or sync only at the pinned tag/commit SHA above—never pull an unpinned default branch. Skim any `.cjs` script before executing it, and run scanners strictly read-only.
2. Auto-Detect Stack & Load Skills On Demand: Inspect the workspace directly (handling monorepos per workspace/package) to detect web, mobile, backend, full-stack, and Supabase signals. Read the root `SKILL.md` orchestrator first, then load only the sub-skill `SKILL.md` files needed for the current phase.
3. Full Security & Vulnerability Audit (`docs/reports/`): Audit the real source code in chunks by area (tracking progress in `coverage-ledger.json` so work can resume across sessions). Include a **Detected Stack** section with file-path evidence at the top of `docs/reports/SECURITY_AUDIT_REPORT.md`, and write:
   - `docs/reports/SECURITY_AUDIT_REPORT.md`
   - `docs/reports/FINDINGS_DETAIL.md`
   - `docs/reports/NEEDS_VALIDATION.md`
   Definitions & Redaction Rules:
   - A finding is **confirmed** ONLY if it has a concrete `file:line`, a reachable code path, and a clear exploit scenario.
   - Anything lacking source/local proof is `needs_validation` and must NEVER be auto-fixed.
   - **Redact all secret values** in every report: show only a short non-sensitive prefix (e.g., first 4–6 chars + `...[REDACTED]`) and the `file:line` location. Never print full keys, tokens, or passwords.
4. Report-Only UI/UX Audit (`docs/reports/UI_UX_AUDIT_REPORT.md`): Inspect frontend/mobile UI against `frontend-design/SKILL.md` (and `mobile-engineering/SKILL.md` when mobile) and write findings using the fixed report template to `docs/reports/UI_UX_AUDIT_REPORT.md`. Strictly read-only on UI code.
5. Summary: Display a concise summary of the detected stack, confirmed security findings, `needs_validation` items, and reported UI/UX issues in your final response. Do NOT commit `docs/reports/` publicly.
```

### Run B — Fix Confirmed Security Issues Only (After Reviewing Run A Reports)

```text
Using the reports already generated in `docs/reports/` from Run A (with https://github.com/josiahdev1/skills@<COMMIT_SHA_OR_TAG> installed locally—no Docker):

1. Baseline & Safe Branching:
   - Create a dedicated git branch before editing any code (never commit directly to `main`).
   - Record a baseline of all existing lint, typecheck, test, and build failures BEFORE making any edits.
2. Fix Confirmed Findings Only:
   - Read `docs/reports/SECURITY_AUDIT_REPORT.md` and `docs/reports/FINDINGS_DETAIL.md`.
   - Fix ONLY **confirmed** security vulnerabilities (concrete `file:line`, reachable code path, clear exploit scenario). **NEVER** auto-fix `NEEDS_VALIDATION` items.
   - **Database safety:** Never apply migrations or alter RLS/policies against a live database—only write local migration files for human review.
   - **UI safety:** No visual or styling changes; minimal component code changes are allowed only when required for a security fix (e.g., preventing XSS).
   - Commit each fix separately with a clear commit message, and add or update a regression test for each fixed finding (noting the test in the report).
3. Honest Verification & Summary:
   - Re-run lint, typecheck, tests, and production build and compare against the recorded baseline.
   - **NEVER** disable lint rules, loosen `tsconfig`, or skip/delete tests to get green. Report any pre-existing or unfixable failures transparently.
   - Display a clear summary of (a) every fixed confirmed security issue (with commit SHA, file paths, and regression tests), (b) any unresolved or pre-existing verification failures, and (c) the reported UI/UX issues from `docs/reports/UI_UX_AUDIT_REPORT.md`.
```

---

## Included Skills

| Skill | Focus |
| :--- | :--- |
| [SKILL.md](SKILL.md) | Master orchestrator (`josiah-dev-skills`) & grounded stack routing |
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

See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for full license terms and upstream modification details.
