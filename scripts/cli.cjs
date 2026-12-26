#!/usr/bin/env node

/**
 * josiah-dev-skills lightweight local CLI (zero external dependencies)
 * Usage:
 *   npx github:josiahdev1/josiah-dev-skills
 *   npx github:josiahdev1/josiah-dev-skills --validate
 *   npx github:josiahdev1/josiah-dev-skills --install [target-dir]
 */

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const REPO_ROOT = path.resolve(__dirname, "..");
const SKILL_DIRS = [
  "josiah-audit",
  "josiah-fix",
  "launchgate",
  "engineering-skills",
  "frontend-design",
  "web-backend-engineering",
  "mobile-engineering",
  "security-audit",
  "security-audit-plus",
  "supabase",
  "supabase-postgres-best-practices",
  "supabase-realtime-data",
  "github-writing-templates",
  "github-stacked-prs",
];

const OPT_IN_CODERABBIT_DIRS = [
  "autofix",
  "code-review",
  "coderabbit-config",
  "coderabbit-secure",
  "coderabbit-setup",
];

const args = process.argv.slice(2);

if (args.includes("--validate")) {
  const res = spawnSync(process.execPath, [path.join(REPO_ROOT, "scripts", "validate-skills.cjs")], {
    stdio: "inherit",
  });
  process.exit(res.status ?? 1);
}

const installIdx = args.indexOf("--install");
if (installIdx !== -1) {
  const nextArg = args[installIdx + 1];
  const targetDir = path.resolve(process.cwd(), nextArg && !nextArg.startsWith("-") ? nextArg : ".agent/skills");
  const withCodeRabbit = args.includes("--with-coderabbit");
  const dirsToCopy = withCodeRabbit ? [...SKILL_DIRS, ...OPT_IN_CODERABBIT_DIRS] : SKILL_DIRS;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.copyFileSync(path.join(REPO_ROOT, "SKILL.md"), path.join(targetDir, "SKILL.md"));
  for (const dir of dirsToCopy) {
    const src = path.join(REPO_ROOT, dir);
    if (fs.existsSync(src)) {
      fs.cpSync(src, path.join(targetDir, dir), { recursive: true, force: true });
    }
  }
  console.log(`Installed josiah-dev-skills (${dirsToCopy.length} folders + root SKILL.md) to ${targetDir}`);
  process.exit(0);
}

console.log("josiah-dev-skills (https://github.com/josiahdev1/josiah-dev-skills)");
console.log("Included local skills:");
for (const dir of SKILL_DIRS) {
  console.log(`  - ${dir}`);
}
console.log("Opt-in CodeRabbit synced skills (pass --with-coderabbit):");
for (const dir of OPT_IN_CODERABBIT_DIRS) {
  console.log(`  - ${dir}`);
}
console.log("\nCommands:");
console.log("  npx github:josiahdev1/josiah-dev-skills --install [dir]                    Copy local skills into .agent/skills (or custom dir)");
console.log("  npx github:josiahdev1/josiah-dev-skills --install [dir] --with-coderabbit  Also copy opt-in synced CodeRabbit skills");
console.log("  npx github:josiahdev1/josiah-dev-skills --validate                         Run full repository skill & security validators");
