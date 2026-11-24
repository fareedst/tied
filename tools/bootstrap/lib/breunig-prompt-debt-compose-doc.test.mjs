/**
 * [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3] Breunig prompt debt compose doc.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "breunig-prompt-debt-compose.md");
const playbookPath = path.join(repoRoot, "tied-bundle", "docs", "prompt-debt-client-eval-playbook.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const citdpPolicyPath = path.join(repoRoot, "tied-bundle", "docs", "citdp-policy.md");
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3",
  "prompt-debt-operator-checklist.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "dbreunig-prompt-debt-vs-tied-agent-management.md",
);
const stubPath = path.join(repoRoot, "docs", "comparisons", "dbreunig-prompt-debt.md");

const GUIDE_MARKERS = [
  "REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3",
  "## Proof boundary",
  "## Scope slice",
  "## Symptoms catalog",
  "## RED before prompt expansion",
  "## Pseudo-code vs prose prompts",
  "## Skill size audit",
  "## Pair-read",
  "## CITDP prompt",
  "## Anti-patterns",
  "dbreunig-prompt-debt-vs-tied-agent-management.md",
  "farley-executable-spec-compose.md",
  "harness-trace-observation-loop.md",
  "not_measured",
  "tied_verify",
  "tied_checklist_gate_validate",
  "dual contract",
  "Breunig-reported",
];

const FORBIDDEN_PATTERNS = [
  /search_instructions/i,
  /mandatory TIED core.*DSPy/i,
  /DSPy as mandatory/i,
];

describe("breunig prompt debt compose [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3]", () => {
  it("compose guide exists with required sections", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    for (const marker of GUIDE_MARKERS) {
      assert.ok(text.includes(marker), `guide missing marker: ${marker}`);
    }
    for (const pattern of FORBIDDEN_PATTERNS) {
      assert.ok(!pattern.test(text), `guide contains forbidden pattern: ${pattern}`);
    }
  });

  it("client-development-index Quick reads links compose guide and comparisons", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(
      text.includes("breunig-prompt-debt-compose.md"),
      "client-development-index missing compose guide link",
    );
    assert.ok(
      text.includes("prompt-debt-client-eval-playbook.md"),
      "client-development-index missing playbook link",
    );
    assert.ok(
      text.includes("dbreunig-prompt-debt-vs-tied-agent-management.md"),
      "client-development-index missing comparison link",
    );
    assert.ok(
      text.includes("REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3"),
      "client-development-index missing REQ token",
    );
  });

  it("prompt-debt checklist exists with compose and playbook links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    assert.ok(text.includes("breunig-prompt-debt-compose.md"), "checklist missing compose link");
    assert.ok(
      text.includes("prompt-debt-client-eval-playbook.md"),
      "checklist missing playbook link",
    );
    assert.ok(
      text.includes("pre-handoff-verification-charter.md"),
      "checklist missing pre-handoff charter link",
    );
    const rowCount = (text.match(/^\| \d+ \|/gm) ?? []).length;
    assert.ok(rowCount >= 9, `checklist expected at least 9 rows, got ${rowCount}`);
  });

  it("citdp-policy documents dual contract literacy", () => {
    const text = fs.readFileSync(citdpPolicyPath, "utf8");
    assert.ok(/dual contract/i.test(text), "citdp-policy missing dual contract pointer");
    assert.ok(/markdown-only tacit/i.test(text), "citdp-policy missing tacit zones pointer");
  });

  it("breunig comparison Phases 1–3 Implemented and names REQ", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(text.includes("REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3"), "comparison missing REQ back-link");
    assert.ok(
      /\|\s*\*\*1\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 1 row not Implemented",
    );
    assert.ok(
      /\|\s*\*\*2\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 2 row not Implemented",
    );
    assert.ok(
      /\|\s*\*\*3\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 3 row not Implemented",
    );
    assert.ok(
      text.includes("breunig-prompt-debt-compose.md"),
      "comparison missing compose guide link",
    );
    assert.ok(text.includes("prompt-debt-client-eval-playbook.md"), "comparison missing playbook link");
  });

  it("stub capture notes link compose guide", () => {
    const text = fs.readFileSync(stubPath, "utf8");
    assert.ok(text.includes("breunig-prompt-debt-compose.md"), "stub missing compose guide link");
  });

  it("playbook exists (cross-link from compose slice)", () => {
    assert.ok(fs.existsSync(playbookPath), `missing playbook: ${playbookPath}`);
  });
});