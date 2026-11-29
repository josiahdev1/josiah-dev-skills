#!/usr/bin/env node

/**
 * Unified Skill Repository Validator
 *
 * Verifies:
 * 1. Every SKILL.md has valid YAML frontmatter with non-empty `name` and `description`.
 * 2. All relative markdown links in SKILL.md and README.md resolve to existing files/dirs.
 * 3. No hardcoded live Supabase project URLs or real publishable/secret keys exist in skills.
 * 4. Both security-audit/audit-all.cjs and the enterprise template audit-all.cjs pass cleanly.
 */

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const REPO_ROOT = path.resolve(__dirname, "..");

const errors = [];
const checks = [];

function walkFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", ".next"].includes(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, results);
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

const allFiles = walkFiles(REPO_ROOT);

// 1. Validate SKILL.md frontmatter
const skillFiles = allFiles.filter((f) => path.basename(f) === "SKILL.md");
let validFrontmatterCount = 0;

for (const skillFile of skillFiles) {
  const rel = path.relative(REPO_ROOT, skillFile);
  const content = fs.readFileSync(skillFile, "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`[Frontmatter] Missing YAML frontmatter in ${rel}`);
    continue;
  }
  const fm = match[1];
  const nameMatch = fm.match(/^name:\s*(.+)$/m);
  const descMatch = fm.match(/^description:\s*(.+)$/m);

  const nameVal = nameMatch ? nameMatch[1].trim().replace(/^["']|["']$/g, "") : "";
  const descVal = descMatch ? descMatch[1].trim().replace(/^["']|["']$/g, "") : "";

  if (!nameVal) {
    errors.push(`[Frontmatter] Missing or empty 'name' in ${rel}`);
  }
  if (!descVal) {
    errors.push(`[Frontmatter] Missing or empty 'description' in ${rel}`);
  }
  if (nameVal && descVal) {
    validFrontmatterCount++;
  }
}
checks.push(`Frontmatter check: ${validFrontmatterCount}/${skillFiles.length} SKILL.md files valid`);

// 2. Validate relative markdown links in SKILL.md and README.md
const docFiles = allFiles.filter((f) => {
  const base = path.basename(f);
  return base === "SKILL.md" || base === "README.md";
});

let checkedLinks = 0;
for (const docFile of docFiles) {
  const relDoc = path.relative(REPO_ROOT, docFile);
  const content = fs.readFileSync(docFile, "utf8");
  // Strip fenced code blocks before scanning markdown links
  const withoutCode = content.replace(/```[\s\S]*?```/g, "");
  const linkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
  let m;
  while ((m = linkRegex.exec(withoutCode)) !== null) {
    const rawTarget = m[1].trim();
    if (
      !rawTarget ||
      rawTarget.startsWith("http://") ||
      rawTarget.startsWith("https://") ||
      rawTarget.startsWith("mailto:") ||
      rawTarget.startsWith("#")
    ) {
      continue;
    }
    const cleanTarget = rawTarget.split("#")[0].split("?")[0];
    if (!cleanTarget) continue;
    checkedLinks++;
    const resolved = path.resolve(path.dirname(docFile), cleanTarget);
    if (!fs.existsSync(resolved)) {
      errors.push(`[Broken Link] ${relDoc} -> ${rawTarget}`);
    }
  }
}
checks.push(`Markdown link check: ${checkedLinks} relative links verified across ${docFiles.length} docs`);

// 3. Secret & stale-project hygiene check (no leaked keys or project-specific references)
const secretPatterns = [
  { name: "Hardcoded Supabase publishable key", regex: /sb_publishable_[A-Za-z0-9_-]{10,}/ },
  { name: "Hardcoded Supabase secret key", regex: /sb_secret_[A-Za-z0-9_-]{10,}/ },
  { name: "Hardcoded project ref URL", regex: /https:\/\/spacfnutrnhzxxbkjrji\.supabase\.co/i },
  { name: "Stale project-specific reference (iloilo-golf-club)", regex: /iloilo-golf-club/i },
];

for (const file of allFiles) {
  if (path.resolve(file) === path.resolve(__filename)) continue;
  if (!/\.(md|cjs|js|ts|tsx|json|yml|yaml|env|example)$/i.test(file)) continue;
  const content = fs.readFileSync(file, "utf8");
  const rel = path.relative(REPO_ROOT, file);
  for (const { name, regex } of secretPatterns) {
    if (regex.test(content)) {
      errors.push(`[Secret Hygiene] ${name} found in ${rel}`);
    }
  }
}
checks.push(`Secret hygiene check: scanned ${allFiles.length} repository files`);

// 4. Run security-audit unified pipeline (root + template)
const auditRunners = [
  path.join(REPO_ROOT, "security-audit", "audit-all.cjs"),
  path.join(
    REPO_ROOT,
    "security-audit",
    "templates",
    "next-supabase-enterprise-engine",
    "scripts",
    "audit-all.cjs"
  ),
];

for (const runner of auditRunners) {
  const relRunner = path.relative(REPO_ROOT, runner);
  if (!fs.existsSync(runner)) {
    errors.push(`[Audit Runner] Missing expected script: ${relRunner}`);
    continue;
  }
  const res = spawnSync(process.execPath, [runner], {
    cwd: path.dirname(runner),
    encoding: "utf8",
  });
  if (res.status !== 0) {
    errors.push(`[Audit Runner] Failed: ${relRunner}\n${res.stdout}\n${res.stderr}`);
  } else {
    checks.push(`Audit runner passed: ${relRunner}`);
  }
}

// 5. Syntax-check all .cjs files with `node --check`
const cjsFiles = allFiles.filter((f) => f.endsWith(".cjs"));
for (const cjsFile of cjsFiles) {
  const rel = path.relative(REPO_ROOT, cjsFile);
  const res = spawnSync(process.execPath, ["--check", cjsFile], { encoding: "utf8" });
  if (res.status !== 0) {
    errors.push(`[Syntax] node --check failed for ${rel}: ${res.stderr.trim()}`);
  }
}
checks.push(`Syntax check: ${cjsFiles.length} .cjs scripts passed node --check`);

// 6. Validate GitHub Actions workflow YAML files
const workflowFiles = allFiles.filter((f) => {
  const rel = path.relative(REPO_ROOT, f).replace(/\\/g, "/");
  return rel.startsWith(".github/workflows/") && /\.(ya?ml)$/i.test(rel);
});

for (const wfFile of workflowFiles) {
  const rel = path.relative(REPO_ROOT, wfFile);
  const content = fs.readFileSync(wfFile, "utf8");
  const lines = content.split(/\r?\n/);

  if (!/^name:\s*\S+/m.test(content)) errors.push(`[Workflow YAML] Missing top-level 'name:' in ${rel}`);
  if (!/^on:\s*$/m.test(content) && !/^on:\s*\S+/m.test(content)) {
    errors.push(`[Workflow YAML] Missing top-level 'on:' in ${rel}`);
  }
  if (!/^jobs:\s*$/m.test(content)) errors.push(`[Workflow YAML] Missing top-level 'jobs:' in ${rel}`);

  let inBlockScalar = false;
  let blockIndent = 0;

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    if (inBlockScalar) {
      if (line.trim() === "") return;
      const indent = line.match(/^ */)[0].length;
      if (indent > blockIndent) return;
      inBlockScalar = false;
    }

    if (/^\t/.test(line)) {
      errors.push(`[Workflow YAML] Leading tab character at ${rel}:${lineNo}`);
    }
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;

    const indent = line.match(/^ */)[0].length;
    if (indent % 2 !== 0) {
      errors.push(`[Workflow YAML] Odd indentation (${indent} spaces) at ${rel}:${lineNo}`);
    }

    if (/:\s*[|>][-+]?\s*$/.test(trimmed)) {
      inBlockScalar = true;
      blockIndent = indent;
    }

    const cronMatch = trimmed.match(/^-\s*cron:\s*['"]([^'"]+)['"]$/);
    if (cronMatch) {
      const fields = cronMatch[1].trim().split(/\s+/);
      if (fields.length !== 5) {
        errors.push(`[Workflow YAML] Invalid 5-field cron expression '${cronMatch[1]}' at ${rel}:${lineNo}`);
      }
    }
  });
}
checks.push(`Workflow YAML check: ${workflowFiles.length} workflow file(s) validated`);

console.log("=== Next.js + Supabase Skills Repository Validation ===");
for (const c of checks) {
  console.log(`  [OK] ${c}`);
}

if (errors.length > 0) {
  console.error("\nValidation FAILED with errors:");
  for (const e of errors) {
    console.error(`  [ERROR] ${e}`);
  }
  process.exit(1);
}

console.log("\nALL REPOSITORY VALIDATIONS PASSED (0 errors).");
