/**
 * [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3] Client eval playbook beside TIED gates.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const playbookPath = path.join(repoRoot, "tied-bundle", "docs", "prompt-debt-client-eval-playbook.md");

const PLAYBOOK_MARKERS = [
  "REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3",
  "## Proof boundary",
  "## Two-plane model",
  "## Model upgrade checklist",
  "## RED before harness edits",
  "## Metric labeling",
  "## Pair-read",
  "## Anti-patterns",
  "tied_validate_consistency",
  "pre-handoff-verification-charter.md",
  "breunig-prompt-debt-compose.md",
];

describe("prompt debt client eval playbook [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3]", () => {
  it("playbook exists with required sections", () => {
    assert.ok(fs.existsSync(playbookPath), `missing playbook: ${playbookPath}`);
    const text = fs.readFileSync(playbookPath, "utf8");
    for (const marker of PLAYBOOK_MARKERS) {
      assert.ok(text.includes(marker), `playbook missing marker: ${marker}`);
    }
  });
});