/**
 * [REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3] Provable vs attributed proof-boundary compose doc.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "provable-attributed-proof-boundary-compose.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const citdpPolicyPath = path.join(repoRoot, "tied-bundle", "docs", "citdp-policy.md");
const ogsGuidePath = path.join(repoRoot, "tied-bundle", "docs", "governance-sensing-proof-boundary-compose.md");
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3",
  "provable-attributed-operator-checklist.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "hide-this-content-addressed-trust-graph-vs-tied-agent-management.md",
);
const stubPath = path.join(repoRoot, "docs", "comparisons", "hide-this-content-addressed-trust-graph.md");

const GUIDE_MARKERS = [
  "REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3",
  "## Proof boundary",
  "## Partition table",
  "## TIED delivery mapping",
  "## Silent gap catalog",
  "## Axiom typing",
  "## Pair-read",
  "## CITDP prompt",
  "## Anti-patterns",
  "hide-this-content-addressed-trust-graph-vs-tied-agent-management.md",
  "governance-sensing-proof-boundary-compose.md",
  "Hide-This-reported",
  "not_measured",
  "tied_checklist_gate_validate",
  "tied_config_get_base_path",
];

describe("provable attributed proof-boundary compose [REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3]", () => {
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
      text.includes("provable-attributed-proof-boundary-compose.md"),
      "client-development-index missing compose guide link",
    );
    assert.ok(
      text.includes("hide-this-content-addressed-trust-graph-vs-tied-agent-management.md"),
      "client-development-index missing Hide This comparison link",
    );
    assert.ok(
      text.includes("REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3"),
      "client-development-index missing REQ token",
    );
  });

  it("operator checklist exists with HPS and comparison links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    assert.ok(
      text.includes("authority-boundary-operator-checklist.md"),
      "checklist missing HPS authority checklist link",
    );
    assert.ok(
      text.includes("hide-this-content-addressed-trust-graph-vs-tied-agent-management.md"),
      "checklist missing Hide This comparison link",
    );
  });

  it("citdp-policy documents provable vs attributed partition literacy", () => {
    const text = fs.readFileSync(citdpPolicyPath, "utf8");
    assert.ok(/provable/i.test(text) && /attributed/i.test(text), "citdp-policy missing partition pointer");
    assert.ok(
      text.includes("provable-attributed-proof-boundary-compose.md"),
      "citdp-policy missing compose guide link",
    );
  });

  it("Hide This comparison Phase 1 Implemented and names REQ", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(
      text.includes("REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3"),
      "comparison missing REQ back-link",
    );
    assert.ok(
      /\|\s*\*\*1\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 1 row not Implemented",
    );
  });

  it("stub capture notes link compose guide", () => {
    const text = fs.readFileSync(stubPath, "utf8");
    assert.ok(
      text.includes("provable-attributed-proof-boundary-compose.md"),
      "stub missing compose guide link",
    );
  });

  it("Open Governance compose pair-read cross-links Hide This guide", () => {
    const text = fs.readFileSync(ogsGuidePath, "utf8");
    assert.ok(
      text.includes("hide-this-content-addressed-trust-graph-vs-tied-agent-management.md"),
      "OGS compose missing Hide This comparison pair-read link",
    );
    assert.ok(
      text.includes("provable-attributed-proof-boundary-compose.md"),
      "OGS compose missing provable-attributed compose pair-read link",
    );
  });
});