#!/usr/bin/env node
/**
 * LINK-01 helper — resolve markdown links in RDB-READERS-GUIDE.md relative to guide dir.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const planDir = path.resolve(__dirname, "..");
const guidePath = path.join(planDir, "RDB-READERS-GUIDE.md");
const repoRoot = path.resolve(planDir, "../../..");

const text = fs.readFileSync(guidePath, "utf8");
const linkRe = /\]\(([^)#]+\.md(?:[^)]*)?)\)/g;
const missing = [];
const seen = new Set();

for (const m of text.matchAll(linkRe)) {
  let target = m[1].split("#")[0].trim();
  if (target.startsWith("http")) continue;
  if (seen.has(target)) continue;
  seen.add(target);
  const abs = path.normalize(path.join(planDir, target));
  if (!fs.existsSync(abs)) {
    missing.push({ target, abs });
  }
}

// Anchor-only links like phase-{0..7} are not files — skip
if (missing.length) {
  console.error("LINK-01 FAIL — missing targets:");
  for (const x of missing) console.error(`  ${x.target}\n    -> ${x.abs}`);
  process.exit(1);
}
console.log(`LINK-01 OK — ${seen.size} unique .md link targets`);