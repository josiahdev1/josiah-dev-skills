# Third-Party Notices & Modifications

This repository (`josiah-dev-skills`) incorporates and extends open-source agent skills from the following upstream projects. All original copyright notices and license terms are preserved.

---

## 1. Cloudflare — `security-audit-skill`
- **Upstream Repository:** https://github.com/cloudflare/security-audit-skill
- **Tracked Upstream Commit:** see [security-audit/UPSTREAM_SHA](security-audit/UPSTREAM_SHA)
- **License:** MIT License (see [security-audit/LICENSE](security-audit/LICENSE))
- **Included Files:** `security-audit/` (6-phase audit methodology, 14 threat vector handbooks, `report-schema.json`, `validate-findings.cjs`, `validate-findings.test.cjs`, `validate-coverage-ledger.cjs`, `validate-coverage-ledger.test.cjs`).
- **Local Modifications:**
  - Appended a multi-stack website-safety checklist, schema-aligned finding template (`confirmed` / `needs_validation` / `rejected`), false-positive checklist, fix-verification rule, canonical `docs/reports/` mapping, and companion links to `security-audit/SKILL.md`.
  - Added Windows (`win32`) safe file-open fallback (`lstatSync` + `fstatSync` identity/symlink verification) to `validate-findings.cjs` and `validate-coverage-ledger.cjs` while preserving POSIX `O_NOFOLLOW | O_NONBLOCK`, stored as re-applicable patches in `security-audit/patches/`.
  - Added local scripts (`audit-all.cjs`, read-only-by-default `engine-scanner.cjs`, `engine-scanner.test.cjs`), local `security-audit/README.md`, and moved the Next.js + Supabase boilerplate to `examples/next-supabase-enterprise-engine/`.
  - Added `.github/workflows/sync-cloudflare-security-audit.yml` for PR-gated weekly upstream sync with patch re-application.
  - Added custom delta handbooks in sibling directory `security-audit-plus/` (`custom — not from Cloudflare/CodeRabbit`) so weekly upstream sync never collides with local extensions.

---

## 4. CodeRabbit — `coderabbitai/skills`
- **Upstream Repository:** https://github.com/coderabbitai/skills
- **Tracked Upstream Commit:** see [CODERABBIT_UPSTREAM_SHA](CODERABBIT_UPSTREAM_SHA) (`f0c27e8b1c8f0bf9e51dd30d55ae4d1effef5071`)
- **License:** MIT License, Copyright (c) 2026 CodeRabbit AI
- **Included Synced Folders:** `autofix/`, `code-review/`, `coderabbit-config/`, `coderabbit-secure/`, `coderabbit-setup/` (unmodified upstream copies, synced weekly via PR-gated `.github/workflows/sync-coderabbit-skills.yml`).
- **Usage Note:** Opt-in only; CodeRabbit CLI/PR review sends code to CodeRabbit's hosted service. `docs/.coderabbit.yaml` is a custom configuration template (`custom — not from Cloudflare/CodeRabbit`).

---

## 5. Methodology & Standards References
- **Trail of Bits** & **OWASP ASVS 5.0 / CVSS v4.0** — Referenced as methodology and standards inspiration in `security-audit-plus/`.
- No endorsement by Cloudflare, CodeRabbit, Trail of Bits, OWASP, Supabase, or Proyecto 26 is implied.

---

## 2. Supabase — `agent-skills`
- **Upstream Repository:** https://github.com/supabase/agent-skills
- **License:** MIT License (per upstream frontmatter)
- **TODO (Upstream License File):** Add the verbatim upstream `LICENSE` file from `https://github.com/supabase/agent-skills` into `supabase/`, `supabase-postgres-best-practices/`, and `supabase-realtime-data/` (not written from memory offline).
- **Included Files:** `supabase/`, `supabase-postgres-best-practices/`, and the foundation for `supabase-realtime-data/`.
- **Local Modifications:**
  - Shortened frontmatter `description` fields for crisp, non-overlapping skill triggering and added `metadata.upstream` attribution plus cross-links to sibling skills.
  - Generalized `supabase-realtime-data/SKILL.md` for any Next.js + Supabase project with placeholder env vars, authorized Realtime channel/subscription filter rules, `@supabase/ssr` setup, channel cleanup patterns, and pointers to canonical security rules in `engineering-skills/SKILL.md`.

---

## 3. Proyecto 26 — `github-skills`
- **Upstream Repository:** https://github.com/proyecto26/github-skills
- **License:** MIT License, Copyright (c) 2026 Proyecto 26 (see [github-writing-templates/LICENSE](github-writing-templates/LICENSE) and [github-stacked-prs/LICENSE](github-stacked-prs/LICENSE))
- **Included Files:** `github-writing-templates/SKILL.md`, `github-stacked-prs/SKILL.md`, and `LICENSE`.
- **Local Modifications:**
  - Added `license: MIT` and `metadata` (`author`, `upstream`) fields to YAML frontmatter. All template content and workflow rules are unchanged.
