/**
 * [REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3] DeFragment provenance labels compose doc.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "defragment-provenance-labels-compose.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const citdpPolicyPath = path.join(repoRoot, "tied-bundle", "docs", "citdp-policy.md");
const ogsComposePath = path.join(repoRoot, "tied-bundle", "docs", "governance-sensing-proof-boundary-compose.md");
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3",
  "provenance-labels-operator-checklist.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md",
);
const stubPath = path.join(repoRoot, "docs", "comparisons", "defragment-genai-safety-whole-endeavor.md");
const qaVocabPath = path.join(repoRoot, "tied-project", "vocab", "quality-assurance.md");

const GUIDE_MARKERS = [
  "REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3",
  "## Proof boundary",
  "## Tier partition table",
  "## Label catalog",
  "## Reported vs observed",
  "## Anti-patterns",
  "## Pair-read",
  "## CITDP prompt",
  "defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md",
  "governance-sensing-proof-boundary-compose.md",
  "provable-attributed-proof-boundary-compose.md",
  "RIG Tier B = Tier A",
  "MCP-read",
  "not_measured",
  "tied_checklist_gate_validate",
  "tied_config_get_base_path",
];

describe("defragment provenance labels compose [REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3]", () => {
  it("compose guide exists with required sections", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    for (const marker of GUIDE_MARKERS) {
      assert.ok(text.includes(marker), `guide missing marker: ${marker}`);
    }
  });

  it("client-development-index Quick reads links compose guide and comparisons", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(
      text.includes("defragment-provenance-labels-compose.md"),
      "client-development-index missing compose guide link",
    );
    assert.ok(
      text.includes("defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md"),
      "client-development-index missing DeFragment comparison link",
    );
    assert.ok(
      text.includes("governance-sensing-proof-boundary-compose.md"),
      "client-development-index missing OGS compose sibling link",
    );
    assert.ok(
      text.includes("REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3"),
      "client-development-index missing REQ token",
    );
  });

  it("provenance labels checklist exists with HPS and comparison links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    assert.ok(
      text.includes("authority-boundary-operator-checklist.md"),
      "checklist missing HPS authority checklist link",
    );
    assert.ok(
      text.includes("defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md"),
      "checklist missing DeFragment comparison link",
    );
  });

  it("citdp-policy documents harness claim provenance literacy", () => {
    const text = fs.readFileSync(citdpPolicyPath, "utf8");
    assert.ok(/provenance label|MCP-read|Tier B/i.test(text), "citdp-policy missing provenance literacy pointer");
  });

  it("OGS compose pair-read cross-links DeFragment provenance guide", () => {
    const text = fs.readFileSync(ogsComposePath, "utf8");
    assert.ok(
      text.includes("defragment-provenance-labels-compose.md"),
      "OGS compose missing DeFragment provenance pair-read link",
    );
  });

  it("DeFragment comparison Phase 1 Implemented and names REQ", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(
      text.includes("REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3"),
      "comparison missing REQ back-link",
    );
    assert.ok(
      /\|\s*\*\*1\*\*\s*\|[^|]*provenance[^|]*\|\s*\*\*Implemented\*\*/i.test(text),
      "comparison Phase 1 provenance row not Implemented",
    );
  });

  it("stub capture notes link compose guide", () => {
    const text = fs.readFileSync(stubPath, "utf8");
    assert.ok(text.includes("defragment-provenance-labels-compose.md"), "stub missing compose guide link");
  });

  it("quality-assurance vocab records harness claim provenance terms", () => {
    const text = fs.readFileSync(qaVocabPath, "utf8");
    assert.ok(text.includes("harness claim provenance"), "vocab missing harness claim provenance");
    assert.ok(text.includes("MCP-read claim"), "vocab missing MCP-read claim");
    assert.ok(text.includes("Tier B harness output"), "vocab missing Tier B harness output");
  });
});