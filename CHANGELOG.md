# Changelog

All notable changes to `josiah-dev-skills` are documented in this file.

## [Unreleased]

### Added
- **`launchgate` Pre-Deployment Security & Hygiene Scanner Integration:**
  - Added `launchgate/SKILL.md` synced from [`josiahdev1/launchgate`](https://github.com/josiahdev1/launchgate) (without vendoring the CLI source repo) and pinned upstream commit in `LAUNCHGATE_UPSTREAM_SHA`.
  - Added PR-gated weekly GitHub Actions sync workflow `.github/workflows/sync-launchgate-skill.yml`.
- Wired `launchgate scan <target-dir> --format json` into `SKILL.md` (Step 3 + Skill Routing Matrix), `josiah-audit/SKILL.md` (Run A Step 2.2), `josiah-fix/SKILL.md` (Run B Step 4 verification), `README.md`, `index.html`, and `scripts/cli.cjs`.

## [v3.1.1]

### Added
- **1-Command Global Slash Skills (Zero Copy-Paste):**
  - `josiah-audit/SKILL.md` (`/josiah-audit`): runs the complete **Run A** audit automatically, detects project stacks, loads all matching `josiah-dev-skills` sub-skills, auto-loads installed Chrome DevTools skills (`chrome-devtools`, `cookie-debugging`, `a11y-debugging`, `debug-optimize-lcp`, `memory-leak-debugging`, `troubleshooting`) and `playwright`, and explicitly authorizes the `swarm` tool when parallel localhost testing is approved — no extra manual `/slash` chips needed.
  - `josiah-fix/SKILL.md` (`/josiah-fix`): runs the complete **Run B** remediation & before/after re-verification automatically with the same zero-extra-slash-command activation and Before/After Severity Scoreboard + Quality Gates output.

### Changed
- Updated `SKILL.md`, `README.md`, `index.html`, `package.json`, and `RELEASING.md` to `v3.1.1`, adding `/josiah-audit` and `/josiah-fix` documentation while preserving byte-identical Run A / Run B copy-paste prompts between `README.md` and `index.html`.

## [v3.1.0]

### Added
- Full **Chrome DevTools MCP 5-skill suite** integration (`chrome-devtools`, `cookie-debugging`, `a11y-debugging`, `debug-optimize-lcp`, `memory-leak-debugging`) in `security-audit-plus/DYNAMIC-BROWSER-AUDIT.md` and `frontend-design/docs/ui-ux-audit/PLAYWRIGHT_QA.md`, with explicit **Headed (visible Chrome) vs. Headless** prompt choice and human-in-the-loop sign-in support.
- Full **Live Route, CRUD & Multi-Role RBAC Regression Matrix** with mandatory `0 leftover DB rows` teardown verification.
- Structured **"Verified Before & After Results" Quality Gates Table** in Run B (`TypeScript`, `Lint`, `Unit & Regression Suites`, `Live Route & RBAC Integration + 0 leftover DB rows`, `Production Build`, and `Live Chrome DevTools Cookie/A11y/LCP/Heap Memory Check`).
- **Multi-Role Swarm Playbook (`/teamwork` / `/swarm`)** in `security-audit-plus/DYNAMIC-BROWSER-AUDIT.md` and copy-pasteable 4-worker Swarm prompt in `README.md`.

### Changed
- Bumped `package.json`, `README.md`, `index.html`, `RELEASING.md`, and `SKILL.md` to `v3.1.0` with exact byte-identical Run A / Run B parity between `README.md` and `index.html`.

## [v3.0.2]

### Added
- `security-audit-plus/DYNAMIC-BROWSER-AUDIT.md`: opt-in live **localhost** dynamic security verification pairing Chrome DevTools + Playwright (multi-role isolated RBAC/IDOR contexts, live network/RSC payloads, cookies, storage, headers, CORS, session logout replay, and `needs_validation` → `confirmed`/`rejected` promotion).
- `frontend-design/docs/ui-ux-audit/PLAYWRIGHT_QA.md`: unified mobile/tablet/desktop (`320px`–`1920px`) live Playwright QA playbook merged into `frontend-design/` with ticket-ready `docs/reports/UI_UX_AUDIT_REPORT.md` handoff.
- `scripts/sync-global-skills.cjs` (`npm run sync:global`): cross-platform (Windows, macOS, Linux) auto-discovering sync for Antigravity/Gemini, Claude Code, Codex, OpenCode, Cursor, and `.agents` (with `--all`, `--target=...`, and `--install-hooks`).

### Changed
- `index.html`: single-screen `h-dvh` 3D PBR 3-Layer Trust Architecture hero (`01 Codebase → 02 Audit → 03 AI Agent`) with emblem/favicons, SEO/JSON-LD/Open Graph/Twitter metadata, and verbatim Run A / Run B copy modal.
- `README.md`, `index.html`, `SKILL.md`, `security-audit/SKILL.md`, `security-audit/README.md`, `security-audit-plus/GAP-MATRIX.md`, `package.json`, and `RELEASING.md`: bumped to `v3.0.2` and added Run A Step 4(e) opt-in live localhost dynamic verification.

## [v3.0.1]

### Added
- Vendored verified, MIT-licensed upstream CodeRabbit skills (`autofix/`, `code-review/`, `coderabbit-config/`, `coderabbit-secure/`, `coderabbit-setup/`) pinned via `CODERABBIT_UPSTREAM_SHA` (`f0c27e8b1c8f0bf9e51dd30d55ae4d1effef5071`).
- `.github/workflows/sync-coderabbit-skills.yml`: PR-gated weekly sync workflow with 40-char SHA-pinned actions, dynamic upstream skill discovery, `engine-scanner.cjs` scan, and risky-instruction flags in PR bodies.
- `.gitignore`: added `skills-lock.json` and `.agents/`.

### Changed
- `SKILL.md`, `README.md`, `index.html`, `THIRD_PARTY_NOTICES.md`, `RELEASING.md`, and `package.json`: bumped to `v3.0.1`, wired the 5 synced opt-in CodeRabbit skills into routing and Run A Step 5 (`<skills-dir>/code-review/SKILL.md`), and kept Run A / Run B byte-identical between `README.md` and `index.html`.
- `scripts/cli.cjs`: includes `security-audit-plus` in `--install` and adds `--with-coderabbit` opt-in flag for the 5 synced CodeRabbit skills.

## [v3.0.0]

### Added
- `security-audit-plus/` (sync-safe sibling directory outside Cloudflare's weekly `rsync --delete` target):
  - `GAP-MATRIX.md` mapping all 14 vendored Cloudflare handbooks (`c1c8a8c1471069fb0e188eeaff69b8e8db6564a8`) against 9 custom delta handbooks.
  - `VARIANT-ANALYSIS.md`, `INSECURE-DEFAULTS.md`, `DIFFERENTIAL-AND-HISTORY.md`, `SUPPLY-CHAIN-AND-CI.md`, `STANDARDS-AND-FALSE-POSITIVE-GATE.md`, `THREAT-MODEL-AND-ATTACK-SURFACE.md`, `SECRETS-AND-DATA-LEAKS.md`, `INJECTION-AUTH-AND-LOGIC.md`, and `PLATFORM-SPECIFIC.md` (each with origin header `custom — not from Cloudflare/CodeRabbit`, delta links to Cloudflare, checklists, vulnerable-vs-safe examples, and grep hints).
- `docs/.coderabbit.yaml`: schema-validated (`schema.v2.json`) optional CodeRabbit configuration template for severity taxonomy, auth/RLS/tenant isolation, fail-open defaults, secrets, N+1/async races, CI hardening, and UI viewport/keyboard checks.
- Expanded `security-audit/engine-scanner.cjs` (read-only, pure Node.js, zero dependencies) with 15 stable rule IDs (`SEC-AUTH-001`, `SEC-CI-001`, `SEC-CI-002`, `SEC-SECRET-001`..`004`, `SEC-SQL-001`, `SEC-XSS-001`, `SEC-RLS-001`, `SEC-RATE-001`, `SEC-JWT-001`, `SEC-CORS-001`, `SEC-DEBUG-001`, `SEC-SUPPLY-001`), Shannon-entropy secret detection, `first4...last2` redaction, `--format=text|json|sarif`, `--fail-on=<severity>`, `--ignore-file`, `--out`, and opt-in `--run-tools`.
- Expanded `security-audit/engine-scanner.test.cjs` with 9 fixture-based self-tests proving rule firing, zero false positives on safe fixtures, redaction across text/JSON/SARIF, baseline suppression, and binary-file skipping.
- Extended `scripts/validate-skills.cjs` with `README.md` ↔ `index.html` Run A/Run B exact parity validation (after HTML unescaping), `security-audit-plus/` vs `security-audit/` filename collision check, zero-Docker check, and stale-tag (`v2.0.0`) check.

### Changed
- `SKILL.md`: added external **CodeRabbit** routing row (`coderabbitai/skills`, CLI docs, Agent Mode, Verify) and recommended audit/review order without adding conflicting local `code-review/` or `qa-testing/` skill folders.
- `README.md` & `index.html`: bumped to `v3.0.0`, kept Run A and Run B word-for-word identical, updated privacy wording for opt-in CodeRabbit hosted review, added the `security-audit-plus/` audit order, opt-in CodeRabbit privacy/secret gate, `findings-extensions.md` sidecar, and PR QA handoff checklist (`@coderabbitai verify` + unverified viewport/keyboard/RLS items).
- `package.json`, `RELEASING.md`, `THIRD_PARTY_NOTICES.md`, `security-audit/README.md`, and `security-audit/SKILL.md` footer updated for `v3.0.0`.

## [v2.0.0]

### Added
- Added copy-paste Run A / Run B prompts pinned to v2.0.0 and RELEASING.md.
- `.github/workflows/sync-cloudflare-security-audit.yml`: preserves local Win32 validator patches via `security-audit/patches/*.patch`, records `security-audit/UPSTREAM_SHA`, and includes `git diff --stat` in PR bodies (PR-only, no auto-merge).
- `security-audit/engine-scanner.test.cjs`: unit tests verifying default read-only behavior, zero secret-value printing, and `--generate-blueprint` opt-in.
- `frontend-design/references/shadcn-nextjs.md`: conditional `shadcn/ui` + Tailwind CSS v4 reference loaded only when `components.json` / `shadcn/ui` is detected.
- `frontend-design/scripts/ui-ux-scan.cjs` and `frontend-design/scripts/ui-ux-scan.test.cjs`: zero-dependency, read-only-by-default UI/UX static scanner (23 web & mobile rules) with unit tests.
- `frontend-design/docs/ui-ux-audit/` (`README.md`, `HOW_TO_FIND.md`, `CHECKLIST.md`, `REPORT_TEMPLATE.md`): report-only UI/UX audit playbook, runtime check guide, 20-area coverage checklist, and canonical report template.
- `.gitattributes` (`* text=auto eol=lf`) and LF line-ending normalization across all text and `.cjs` shebang files.
- `LICENSE`, `THIRD_PARTY_NOTICES.md`, and `CHANGELOG.md`.

### Changed
- `security-audit/engine-scanner.cjs`: made read-only (stdout-only) by default; moved file generation behind `--generate-blueprint` and scoped Next.js + Supabase blueprint generation strictly to Next.js + Supabase stacks.
- `security-audit/SKILL.md`: unified canonical report path (`docs/reports/REPORT.md`, `FINDINGS-DETAIL.md`, `NEEDS-VALIDATION.md`) with mandatory target `.gitignore` verification, aligned finding template verdicts with `report-schema.json` (`confirmed` / `needs_validation` / `rejected`), and added false-positive checklist + regression-test verification rules.
- `SKILL.md` and `README.md`: replaced one-shot flow with two-phase Run A (audit/report-only) and Run B (fix confirmed security issues only), pinned git clone + checkout `<TAG_OR_SHA>` syntax, grounded stack detection signals, monorepo handling, on-demand skill loading, and context-budget rules.
- `engineering-skills/SKILL.md`: rewritten as imperative build-time engineering and security rules (single source of truth), including `signOut()` scope guidance, Server Actions public-POST auth rules, and custom Route Handler CSRF rules.
- `web-backend-engineering/SKILL.md`, `mobile-engineering/SKILL.md`, `supabase-realtime-data/SKILL.md`: replaced duplicated security rules with one-line pointers to `engineering-skills/SKILL.md`.
- Moved `security-audit/templates/next-supabase-enterprise-engine/` to `examples/next-supabase-enterprise-engine/` and removed 8 duplicate script/schema/license files.
