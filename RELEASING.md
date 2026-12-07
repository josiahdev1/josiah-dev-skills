# Releasing `josiah-dev-skills`

Maintainer release checklist. Do not include this file inside user-facing copy-paste prompts.

> **Important:** Both `README.md` and `index.html` prompts (Run A and Run B) require agents to verify `git describe --tags --exact-match` against the pinned release tag (`v3.1.1`). Agents will intentionally **stop at the pin check** until that tag exists on GitHub.

---

## Release Publish Checklist (`v3.1.1`)

1. **Validate locally:**
   ```bash
   node scripts/validate-skills.cjs
   ```
2. **Verify repository visibility:** In GitHub **Settings → General → Danger Zone**, confirm `josiahdev1/josiah-dev-skills` is set to **Public**.
3. **Push `main`:**
   ```bash
   git push origin main
   ```
4. **Create and push the matching release tag** (must match `package.json` `"version"`, `README.md`, and `index.html`):
   ```bash
   git tag v3.1.1
   git push origin v3.1.1
   ```
5. **Smoke-test from a fresh clone in a different project:**
   - Open a separate application repository (never run Run A or Run B inside `josiah-dev-skills` itself) in a fresh AI agent session.
   - Paste **Run A** from the GitHub `README.md` (or run `/josiah-audit` if globally synced), confirm it checks out `v3.1.1` cleanly and writes `docs/reports/`, then review the reports and test **Run B** (`/josiah-fix`).
6. **Verify Run B stop-guard:** In a project without `docs/reports/`, paste **Run B** and confirm the agent stops immediately and instructs you to run **Run A** first.

---

## Future Releases (`vX.Y.Z`)

On every future release, update **all four** together in the same release prep before tagging:
1. `package.json` (`"version": "X.Y.Z"`)
2. Both **Run A** and **Run B** prompts in `README.md` and `index.html` (`vX.Y.Z`, kept word-for-word identical)
3. `RELEASING.md` (`vX.Y.Z`)
4. `CHANGELOG.md` (new `## [vX.Y.Z]` section at the top)

Then run `node scripts/validate-skills.cjs`, push `main`, and push the new tag (`git tag vX.Y.Z && git push origin vX.Y.Z`).
