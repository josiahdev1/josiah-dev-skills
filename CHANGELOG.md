# Changelog

All notable changes to `josiah-dev-skills` are documented in this file.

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
