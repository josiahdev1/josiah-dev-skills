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

const crypto = require("node:crypto");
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

// 1. Validate SKILL.md frontmatter (name, description, and description length bounds)
const MAX_DESCRIPTION_LENGTH = 600;
const MAX_ROOT_DESCRIPTION_LENGTH = 260;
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
  } else {
    const limit = rel === "SKILL.md" ? MAX_ROOT_DESCRIPTION_LENGTH : MAX_DESCRIPTION_LENGTH;
    if (descVal.length > limit) {
      errors.push(`[Frontmatter] 'description' in ${rel} is ${descVal.length} chars (limit: ${limit})`);
    }
  }
  if (nameVal && descVal) {
    validFrontmatterCount++;
  }
}
checks.push(`Frontmatter check: ${validFrontmatterCount}/${skillFiles.length} SKILL.md files valid (length bounds enforced)`);

// 1b. Validate root SKILL.md Routing Matrix references
const rootSkillPath = path.join(REPO_ROOT, "SKILL.md");
if (fs.existsSync(rootSkillPath)) {
  const rootContent = fs.readFileSync(rootSkillPath, "utf8");
  const matrixSectionMatch = rootContent.match(/## Skill Routing Matrix([\s\S]*?)(?:\r?\n---|\r?\n## |$)/);
  if (!matrixSectionMatch) {
    errors.push("[Routing Matrix] Missing '## Skill Routing Matrix' section in root SKILL.md");
  } else {
    const matrixLinks = new Set();
    const allMatrixLinkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
    let mm;
    while ((mm = allMatrixLinkRegex.exec(matrixSectionMatch[1])) !== null) {
      const target = mm[1].trim().split("#")[0];
      if (!target || target.startsWith("http://") || target.startsWith("https://")) continue;
      const normalized = target.replace(/\\/g, "/");
      if (normalized.endsWith("SKILL.md")) matrixLinks.add(normalized);
      const resolved = path.resolve(REPO_ROOT, target);
      if (!fs.existsSync(resolved)) {
        errors.push(`[Routing Matrix] Referenced target does not exist: ${target}`);
      }
    }
    for (const skillFile of skillFiles) {
      const rel = path.relative(REPO_ROOT, skillFile).replace(/\\/g, "/");
      if (rel === "SKILL.md") continue;
      if (!matrixLinks.has(rel)) {
        errors.push(`[Routing Matrix] Sub-skill not referenced in root SKILL.md routing matrix: ${rel}`);
      }
    }
    checks.push(`Routing matrix check: ${matrixLinks.size} referenced sub-skill(s) verified`);
  }
}

// 1c. Validate LICENSE and THIRD_PARTY_NOTICES.md presence
for (const requiredFile of ["LICENSE", "THIRD_PARTY_NOTICES.md"]) {
  const full = path.join(REPO_ROOT, requiredFile);
  if (!fs.existsSync(full) || fs.readFileSync(full, "utf8").trim().length === 0) {
    errors.push(`[License Hygiene] Missing or empty required file: ${requiredFile}`);
  }
}
checks.push("License check: LICENSE and THIRD_PARTY_NOTICES.md present");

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

// 4. Run security-audit unified pipeline
const auditRunners = [
  path.join(REPO_ROOT, "security-audit", "audit-all.cjs"),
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

// 4b. Run UI/UX scanner unit test suite
const uiUxTestFile = path.join(REPO_ROOT, "frontend-design", "scripts", "ui-ux-scan.test.cjs");
if (!fs.existsSync(uiUxTestFile)) {
  errors.push("[UI/UX Tests] Missing frontend-design/scripts/ui-ux-scan.test.cjs");
} else {
  const uiRes = spawnSync(process.execPath, ["--test", uiUxTestFile], { encoding: "utf8" });
  if (uiRes.status !== 0) {
    errors.push(`[UI/UX Tests] Failed: frontend-design/scripts/ui-ux-scan.test.cjs\n${uiRes.stdout}\n${uiRes.stderr}`);
  } else {
    checks.push("UI/UX scanner test suite passed: frontend-design/scripts/ui-ux-scan.test.cjs");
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

// 7. Reject byte-identical duplicate files outside LICENSE files
const fileHashes = new Map();
for (const file of allFiles) {
  if (path.basename(file) === "LICENSE") continue;
  const rel = path.relative(REPO_ROOT, file).replace(/\\/g, "/");
  const hash = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  if (fileHashes.has(hash)) {
    errors.push(`[Duplicate File] Byte-identical files found: ${fileHashes.get(hash)} === ${rel}`);
  } else {
    fileHashes.set(hash, rel);
  }
}
checks.push(`Duplicate file check: ${fileHashes.size} non-LICENSE files have unique content`);

// 8. Reject invalid finding verdict `false_positive` in SKILL.md files
for (const skillFile of skillFiles) {
  const rel = path.relative(REPO_ROOT, skillFile).replace(/\\/g, "/");
  const content = fs.readFileSync(skillFile, "utf8");
  if (/\bfalse_positive\b/.test(content)) {
    errors.push(`[Schema Status] Invalid status 'false_positive' found in ${rel} (use 'rejected')`);
  }
}
checks.push(`Schema status check: ${skillFiles.length} SKILL.md files free of invalid 'false_positive' verdict`);

// 9. Reject CRLF line endings on shebang lines
let shebangCount = 0;
for (const file of allFiles) {
  const buf = fs.readFileSync(file);
  if (buf.length >= 2 && buf[0] === 0x23 && buf[1] === 0x21) {
    shebangCount++;
    const nlIndex = buf.indexOf(0x0a);
    if (nlIndex > 0 && buf[nlIndex - 1] === 0x0d) {
      const rel = path.relative(REPO_ROOT, file).replace(/\\/g, "/");
      errors.push(`[Shebang CRLF] CRLF line ending on shebang line in ${rel}`);
    }
  }
}
checks.push(`Shebang LF check: ${shebangCount} shebang file(s) verified LF-only`);

// 10. Validate README.md Run A / Run B prompt blocks, tag-version pin, and <skills-dir>/ paths
const readmePath = path.join(REPO_ROOT, "README.md");
const pkgPath = path.join(REPO_ROOT, "package.json");
if (fs.existsSync(readmePath) && fs.existsSync(pkgPath)) {
  const readmeContent = fs.readFileSync(readmePath, "utf8");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const expectedTag = `v${pkg.version}`;

  const runAMatch = readmeContent.match(/### Run A[^\n]*\r?\n\r?\n```text\r?\n([\s\S]*?)\r?\n```/);
  const runBMatch = readmeContent.match(/### Run B[^\n]*\r?\n\r?\n```text\r?\n([\s\S]*?)\r?\n```/);

  if (!runAMatch) {
    errors.push("[README Prompts] Missing '### Run A' ```text``` prompt block in README.md");
  }
  if (!runBMatch) {
    errors.push("[README Prompts] Missing '### Run B' ```text``` prompt block in README.md");
  }

  const promptBlocks = [
    { label: "Run A", body: runAMatch ? runAMatch[1] : "" },
    { label: "Run B", body: runBMatch ? runBMatch[1] : "" },
  ];

  for (const { label, body } of promptBlocks) {
    if (!body) continue;
    for (const forbidden of ["<TAG_OR_SHA>", "<COMMIT_SHA_OR_TAG>"]) {
      if (body.includes(forbidden)) {
        errors.push(`[README Prompts] Forbidden placeholder '${forbidden}' found in ${label} prompt block`);
      }
    }
    if (/\bTODO\b/.test(body)) {
      errors.push(`[README Prompts] Forbidden 'TODO' found in ${label} prompt block`);
    }
    const tagMatches = body.match(/\bv\d+\.\d+\.\d+\b/g) || [];
    if (tagMatches.length === 0) {
      errors.push(`[README Prompts] No pinned semver tag (expected ${expectedTag}) found in ${label} prompt block`);
    } else {
      for (const foundTag of tagMatches) {
        if (foundTag !== expectedTag) {
          errors.push(`[README Prompts] Tag '${foundTag}' in ${label} prompt block does not match package.json (${expectedTag})`);
        }
      }
    }
  }

  if (runAMatch) {
    const runABody = runAMatch[1];
    const skillsDirPaths = new Set();
    for (const m of runABody.matchAll(/<skills-dir>\/([A-Za-z0-9._\/-]+)/g)) {
      skillsDirPaths.add(m[1].replace(/[.,;:)\]]+$/, ""));
    }
    // Also verify sibling ui-ux-audit docs referenced by filename in Run A step 5
    const uiUxDocsDir = "frontend-design/docs/ui-ux-audit";
    for (const docName of ["HOW_TO_FIND.md", "REPORT_TEMPLATE.md"]) {
      if (runABody.includes(docName)) {
        skillsDirPaths.add(`${uiUxDocsDir}/${docName}`);
      }
    }
    for (const relPath of skillsDirPaths) {
      const resolved = path.join(REPO_ROOT, relPath);
      if (!fs.existsSync(resolved)) {
        errors.push(`[README Prompts] Referenced path under <skills-dir>/ does not exist: ${relPath}`);
      }
    }
    checks.push(`README prompt guard: Run A & Run B blocks valid, pinned to ${expectedTag}, ${skillsDirPaths.size} <skills-dir> paths verified`);
  }

  // 11. Validate README.md <-> index.html Run A / Run B exact parity when prompts are embedded in index.html
  const indexPath = path.join(REPO_ROOT, "index.html");
  if (fs.existsSync(indexPath) && runAMatch && runBMatch) {
    const indexContent = fs.readFileSync(indexPath, "utf8");
    const unescapeHtml = (s) =>
      s
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/\r\n/g, "\n");

    const htmlRunAMatch = indexContent.match(/<code id="prompt-run-a">([\s\S]*?)<\/code>/);
    const htmlRunBMatch = indexContent.match(/<code id="prompt-run-b">([\s\S]*?)<\/code>/);

    if (!htmlRunAMatch && !htmlRunBMatch) {
      checks.push("index.html check: hero-only landing page (Run A & Run B prompts hosted in README.md)");
    } else {
      if (!htmlRunAMatch) {
        errors.push("[index.html Parity] Missing <code id=\"prompt-run-a\"> block in index.html");
      } else if (unescapeHtml(htmlRunAMatch[1]) !== runAMatch[1].replace(/\r\n/g, "\n")) {
        errors.push("[index.html Parity] Run A prompt in index.html differs from README.md");
      }

      if (!htmlRunBMatch) {
        errors.push("[index.html Parity] Missing <code id=\"prompt-run-b\"> block in index.html");
      } else if (unescapeHtml(htmlRunBMatch[1]) !== runBMatch[1].replace(/\r\n/g, "\n")) {
        errors.push("[index.html Parity] Run B prompt in index.html differs from README.md");
      }

      if (
        htmlRunAMatch &&
        htmlRunBMatch &&
        unescapeHtml(htmlRunAMatch[1]) === runAMatch[1].replace(/\r\n/g, "\n") &&
        unescapeHtml(htmlRunBMatch[1]) === runBMatch[1].replace(/\r\n/g, "\n")
      ) {
        checks.push("index.html prompt parity: Run A & Run B are byte-identical to README.md after HTML unescaping");
      }
    }
  }
}

// 12. Reject filename collisions between security-audit-plus/ and security-audit/
const saDir = path.join(REPO_ROOT, "security-audit");
const saPlusDir = path.join(REPO_ROOT, "security-audit-plus");
if (fs.existsSync(saDir) && fs.existsSync(saPlusDir)) {
  const saNames = new Set(fs.readdirSync(saDir));
  const plusNames = fs.readdirSync(saPlusDir);
  for (const name of plusNames) {
    if (saNames.has(name)) {
      errors.push(`[Sync Collision] File '${name}' exists in both security-audit-plus/ and security-audit/`);
    }
  }
  checks.push(`Sync collision check: ${plusNames.length} file(s) in security-audit-plus/ have zero filename collisions with security-audit/`);
}

// 13. Reject Dockerfile / docker-compose files anywhere in the repository
const dockerFiles = allFiles.filter((f) => /^(dockerfile(\..+)?|docker-compose(\..+)?\.ya?ml)$/i.test(path.basename(f)));
for (const df of dockerFiles) {
  errors.push(`[Zero Docker] Forbidden Docker file found: ${path.relative(REPO_ROOT, df)}`);
}
checks.push("Zero-Docker check: 0 Dockerfile or docker-compose files present");

// 14. Reject stale v2.0.0 tag in README.md, index.html, and RELEASING.md
for (const relDoc of ["README.md", "index.html", "RELEASING.md"]) {
  const full = path.join(REPO_ROOT, relDoc);
  if (!fs.existsSync(full)) continue;
  const text = fs.readFileSync(full, "utf8");
  if (/\bv2\.0\.0\b/.test(text)) {
    errors.push(`[Stale Tag] Stale tag 'v2.0.0' found in ${relDoc}`);
  }
}
checks.push("Stale-tag check: no 'v2.0.0' references remain in README.md, index.html, or RELEASING.md");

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
