/**
 * [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY]
 */
import fs from "node:fs";
import path from "node:path";

const ENTRY_SPLIT = /^\s*-\s+prompt_id:\s*/m;

function parseAliases(block) {
  const aliases = [];
  const m = block.match(/allowed_aliases:\s*\n((?:[ \t]+-\s+REQ-[A-Z0-9_]+\n?)+)/);
  if (!m) return aliases;
  for (const line of m[1].split("\n")) {
    const a = line.match(/-\s+(REQ-[A-Z0-9_]+)/);
    if (a) aliases.push(a[1]);
  }
  return aliases;
}

export function loadCanonicalRegistry(registryPath) {
  const text = fs.readFileSync(registryPath, "utf8");
  const byPrompt = new Map();
  const parts = text.split(ENTRY_SPLIT);
  for (const part of parts.slice(1)) {
    const promptMatch = part.match(/^(PROMPT-WF-\d{2})/);
    if (!promptMatch) continue;
    const prompt_id = promptMatch[1];
    const canMatch = part.match(/canonical_product_req:\s*(REQ-[A-Z0-9_]+)/);
    if (!canMatch) continue;
    byPrompt.set(prompt_id, {
      prompt_id,
      canonical_product_req: canMatch[1],
      allowed_aliases: parseAliases(part),
    });
  }
  return {
    registryPath,
    entries: [...byPrompt.values()].sort((a, b) => a.prompt_id.localeCompare(b.prompt_id)),
    byPrompt,
  };
}

export function resolveRegistryPath(storeRoot) {
  return path.join(storeRoot, "tied-project/config/wf-trial-canonical-product-req.v1.yaml");
}

export function checkProductReqAgainstRegistry({ registry, promptId, productReq }) {
  if (!promptId || !productReq) {
    return { ok: true, skip: true, reason: "missing_prompt_or_token" };
  }
  const entry = registry.byPrompt.get(promptId);
  if (!entry) {
    return { ok: true, skip: true, reason: "unknown_prompt" };
  }
  if (productReq === entry.canonical_product_req) {
    return { ok: true, entry };
  }
  if (entry.allowed_aliases.includes(productReq)) {
    return { ok: true, entry, alias: true };
  }
  if (productReq.startsWith("REQ-WF_TRIAL_")) {
    return {
      ok: false,
      entry,
      reason: "harness_prefix_on_product",
      canonical: entry.canonical_product_req,
    };
  }
  return {
    ok: false,
    entry,
    reason: "not_canonical_or_alias",
    canonical: entry.canonical_product_req,
  };
}

export function parsePromptIdFromPlanMarkdown(text) {
  const m =
    text.match(/\*\*Trial:\*\*[^\n]*\b(PROMPT-WF-\d{2})\b/i) ||
    text.match(/\b(PROMPT-WF-\d{2})\b/);
  return m ? m[1].toUpperCase() : null;
}

export function findPromptIdInWorkspace(workspaceRoot) {
  const working = path.join(workspaceRoot, "tied-project/working");
  if (!fs.existsSync(working)) return null;
  for (const name of fs.readdirSync(working).sort()) {
    if (!name.startsWith("REQ-")) continue;
    const plan = path.join(working, name, "PLAN.md");
    if (!fs.existsSync(plan)) continue;
    const pid = parsePromptIdFromPlanMarkdown(fs.readFileSync(plan, "utf8"));
    if (pid) return pid;
  }
  return null;
}

function main() {
  const [, , cmd, registryArg, promptArg, tokenArg] = process.argv;
  if (cmd !== "check") {
    process.stderr.write("usage: wf-trial-canonical-product-req.mjs check REGISTRY PROMPT_ID TOKEN\n");
    process.exit(2);
  }
  const registry = loadCanonicalRegistry(path.resolve(registryArg));
  const result = checkProductReqAgainstRegistry({
    registry,
    promptId: promptArg,
    productReq: tokenArg,
  });
  if (result.ok) {
    process.exit(0);
  }
  process.stderr.write(
    `DIAGNOSTIC: WF_TRIAL_PRODUCT_REQ_CANONICAL_MISMATCH prompt=${promptArg} token=${tokenArg} ` +
      `canonical=${result.canonical} reason=${result.reason}\n`,
  );
  if (process.env.WF_TRIAL_STRICT_PRODUCT_REQ === "1") {
    process.exit(1);
  }
  process.exit(0);
}

import { fileURLToPath } from "node:url";

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}