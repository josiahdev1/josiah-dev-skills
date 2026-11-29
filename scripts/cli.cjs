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
  "engineering-skills",
  "frontend-design",
  "web-backend-engineering",
  "mobile-engineering",
  "security-audit",
  "supabase",
  "supabase-postgres-best-practices",
  "supabase-realtime-data",
  "github-writing-templates",
  "github-stacked-prs",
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
  const targetDir = path.resolve(process.cwd(), args[installIdx + 1] || ".agent/skills");
  fs.mkdirSync(targetDir, { recursive: true });
  fs.copyFileSync(path.join(REPO_ROOT, "SKILL.md"), path.join(targetDir, "SKILL.md"));
  for (const dir of SKILL_DIRS) {
    const src = path.join(REPO_ROOT, dir);
    if (fs.existsSync(src)) {
      fs.cpSync(src, path.join(targetDir, dir), { recursive: true, force: true });
    }
  }
  console.log(`Installed josiah-dev-skills (${SKILL_DIRS.length} skills + root SKILL.md) to ${targetDir}`);
  process.exit(0);
}

console.log("josiah-dev-skills (https://github.com/josiahdev1/josiah-dev-skills)");
console.log("Included skills:");
for (const dir of SKILL_DIRS) {
  console.log(`  - ${dir}`);
}
console.log("\nCommands:");
console.log("  npx github:josiahdev1/josiah-dev-skills --install [dir]   Copy all skills into .agent/skills (or custom dir)");
console.log("  npx github:josiahdev1/josiah-dev-skills --validate        Run full repository skill & security validators");
