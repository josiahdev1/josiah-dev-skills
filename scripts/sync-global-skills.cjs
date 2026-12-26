#!/usr/bin/env node

/**
 * Universal Multi-Agent Global Skills Sync for josiah-dev-skills
 *
 * Pure Node.js, zero dependencies, cross-platform (Windows, macOS, Linux).
 * Works for ANY user across:
 *   - Antigravity / Gemini : ~/.gemini/config/skills
 *   - Claude Code          : ~/.claude/skills
 *   - Codex                : ~/.codex/skills
 *   - OpenCode             : ~/.config/opencode/skills
 *   - Cursor               : ~/.cursor/skills
 *   - Shared Agents        : ~/.agents/skills
 *
 * Behavior:
 * - Automatically discovers every skill folder containing SKILL.md (plus security-audit-plus/).
 * - By default, syncs to every detected agent config folder already present in the user's home dir.
 * - Never touches unrelated third-party skills (e.g. playwright, unslop, ponytail).
 *
 * Usage:
 *   node scripts/sync-global-skills.cjs                      # Sync all detected AI agents
 *   node scripts/sync-global-skills.cjs --all                # Create & sync all 6 agent folders
 *   node scripts/sync-global-skills.cjs --target=gemini,claude,cursor
 *   node scripts/sync-global-skills.cjs --dir=/custom/skills
 *   node scripts/sync-global-skills.cjs --install-hooks      # Install local git post-commit/merge/checkout hooks
 */

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const REPO_ROOT = path.resolve(__dirname, "..");
const HOME = os.homedir();

const AGENT_TARGETS = [
  { id: "gemini", label: "Antigravity / Gemini", detectDir: path.join(HOME, ".gemini"), skillsDir: path.join(HOME, ".gemini", "config", "skills") },
  { id: "claude", label: "Claude Code", detectDir: path.join(HOME, ".claude"), skillsDir: path.join(HOME, ".claude", "skills") },
  { id: "codex", label: "Codex", detectDir: path.join(HOME, ".codex"), skillsDir: path.join(HOME, ".codex", "skills") },
  { id: "opencode", label: "OpenCode", detectDir: path.join(HOME, ".config", "opencode"), skillsDir: path.join(HOME, ".config", "opencode", "skills") },
  { id: "cursor", label: "Cursor", detectDir: path.join(HOME, ".cursor"), skillsDir: path.join(HOME, ".cursor", "skills") },
  { id: "agents", label: "Shared Agents (.agents)", detectDir: path.join(HOME, ".agents"), skillsDir: path.join(HOME, ".agents", "skills") },
];

const SKIP_TOP_LEVEL = new Set([".git", "node_modules", "image", ".agents", "docs", "josiah-dev-skills"]);
const EXTRA_SYNC_DIRS = ["security-audit-plus"];

function mirrorDir(src, dst, skipSet = new Set()) {
  fs.mkdirSync(dst, { recursive: true });
  const srcEntries = fs.readdirSync(src, { withFileTypes: true });
  const keepNames = new Set();

  for (const entry of srcEntries) {
    if (skipSet.has(entry.name)) continue;
    if (entry.isSymbolicLink()) continue;
    keepNames.add(entry.name);
    const from = path.join(src, entry.name);
    const to = path.join(dst, entry.name);

    if (entry.isDirectory()) {
      mirrorDir(from, to);
    } else if (entry.isFile()) {
      fs.copyFileSync(from, to);
    }
  }

  for (const existing of fs.readdirSync(dst, { withFileTypes: true })) {
    if (!keepNames.has(existing.name)) {
      fs.rmSync(path.join(dst, existing.name), { recursive: true, force: true });
    }
  }
}

function discoverSkillDirs() {
  const found = [];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (!entry.isDirectory() || SKIP_TOP_LEVEL.has(entry.name) || entry.name.startsWith(".")) continue;
    const skillFile = path.join(REPO_ROOT, entry.name, "SKILL.md");
    if (fs.existsSync(skillFile) || EXTRA_SYNC_DIRS.includes(entry.name)) {
      found.push(entry.name);
    }
  }
  return found.sort();
}

function installGitHooks() {
  const hooksDir = path.join(REPO_ROOT, ".git", "hooks");
  if (!fs.existsSync(hooksDir)) {
    console.error("[sync-global-skills] .git/hooks not found; skipping hook install.");
    return;
  }
  const hookBody = [
    "#!/bin/sh",
    "# Auto-sync josiah-dev-skills to detected local AI agent global skill folders",
    'node "$(git rev-parse --show-toplevel)/scripts/sync-global-skills.cjs"',
    "",
  ].join("\n");

  for (const hookName of ["post-commit", "post-merge", "post-checkout"]) {
    const hookPath = path.join(hooksDir, hookName);
    fs.writeFileSync(hookPath, hookBody, { encoding: "utf8", mode: 0o755 });
  }
  console.log("[sync-global-skills] Installed git hooks: post-commit, post-merge, post-checkout");
}

function resolveTargets(args) {
  const syncAll = args.includes("--all");
  const targetArg = args.find((a) => a.startsWith("--target="));
  const dirArg = args.find((a) => a.startsWith("--dir="));

  if (dirArg) {
    const customDir = path.resolve(dirArg.slice("--dir=".length));
    return [{ id: "custom", label: "Custom", skillsDir: customDir }];
  }

  if (process.env.GEMINI_SKILLS_DIR) {
    return [{ id: "env", label: "GEMINI_SKILLS_DIR", skillsDir: path.resolve(process.env.GEMINI_SKILLS_DIR) }];
  }

  if (targetArg) {
    const wanted = new Set(targetArg.slice("--target=".length).split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
    return AGENT_TARGETS.filter((t) => wanted.has(t.id));
  }

  if (syncAll) {
    return AGENT_TARGETS;
  }

  // Default: sync every agent whose config root already exists on this machine
  return AGENT_TARGETS.filter((t) => fs.existsSync(t.detectDir));
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--install-hooks")) {
    installGitHooks();
  }

  const targets = resolveTargets(args);
  if (targets.length === 0) {
    console.log("[sync-global-skills] No installed AI agent config directories detected. Pass --all or --dir=<path> to create one.");
    return;
  }

  const repoReal = fs.realpathSync(REPO_ROOT);
  const skillDirs = discoverSkillDirs();
  for (const target of targets) {
    fs.mkdirSync(target.skillsDir, { recursive: true });
    const targetReal = fs.realpathSync(target.skillsDir);
    const rel = path.relative(repoReal, targetReal);
    if (rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel))) {
      console.log(`[sync-global-skills] ${target.label}: skipped (${target.skillsDir} resolves to this repository itself)`);
      continue;
    }
    mirrorDir(REPO_ROOT, path.join(target.skillsDir, "josiah-dev-skills"), new Set([".git", "node_modules", "image", ".agents", "josiah-dev-skills"]));
    for (const dirName of skillDirs) {
      mirrorDir(path.join(REPO_ROOT, dirName), path.join(target.skillsDir, dirName));
    }
    console.log(`[sync-global-skills] ${target.label}: synced josiah-dev-skills + ${skillDirs.length} skills -> ${target.skillsDir}`);
  }
}

main();
