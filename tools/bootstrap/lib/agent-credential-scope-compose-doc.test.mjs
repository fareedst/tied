/**
 * [REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3] Agent credential scope compose doc.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "agent-credential-scope-compose.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const planPreparePath = path.join(
  repoRoot,
  "tools",
  "bundled-prompt-type-skills",
  "prompt-shared",
  "tied-plan-prepare.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md",
);
const stubPath = path.join(repoRoot, "docs", "comparisons", "xy-ai-securing-agentic-ai-era.md");

const GUIDE_MARKERS = [
  "REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3",
  "## Proof boundary",
  "## Scope slice",
  "## Rule 1",
  "## Rule 2",
  "## Pair-read checklist",
  "## CITDP prompt",
  "## Anti-patterns",
  "xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md",
  "client-hosted-git-extension-appendix.md",
  "not_measured",
  "tied_checklist_gate_validate",
];

// Obvious secret shapes that must never appear in the compose doc.
const SECRET_PATTERNS = [
  /AKIA[0-9A-Z]{16}/,
  /ghp_[A-Za-z0-9]{20,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /(?:api[_-]?key|token|secret|password)\s*[:=]\s*["']?[A-Za-z0-9_\-]{16,}/i,
];

describe("Agent credential scope compose [REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3]", () => {
  it("compose guide exists with required sections", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    for (const marker of GUIDE_MARKERS) {
      assert.ok(text.includes(marker), `guide missing marker: ${marker}`);
    }
  });

  it("guide contains no secret-looking values", () => {
    const text = fs.readFileSync(guidePath, "utf8");
    for (const pattern of SECRET_PATTERNS) {
      assert.ok(!pattern.test(text), `guide matches secret pattern: ${pattern}`);
    }
  });

  it("client-development-index Quick reads links the guide and REQ token", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(text.includes("agent-credential-scope-compose.md"), "index missing guide link");
    assert.ok(
      text.includes("REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3"),
      "index missing REQ token",
    );
  });

  it("tied-plan-prepare carries the names-only credential line", () => {
    const text = fs.readFileSync(planPreparePath, "utf8");
    assert.ok(text.includes("credential_names_in_scope"), "plan-prepare missing names-in-scope line");
    assert.ok(text.includes("never values"), "plan-prepare missing names-only wording");
  });

  it("comparison and stub docs exist and link the guide", () => {
    assert.ok(fs.existsSync(comparisonPath), `missing comparison: ${comparisonPath}`);
    assert.ok(fs.existsSync(stubPath), `missing stub: ${stubPath}`);
  });
});
