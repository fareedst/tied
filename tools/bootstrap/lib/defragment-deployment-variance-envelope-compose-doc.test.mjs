/**
 * [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] deployment variance compose doc.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(
  repoRoot,
  "tied-bundle",
  "docs",
  "defragment-deployment-variance-envelope-compose.md",
);
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const provenancePath = path.join(repoRoot, "tied-bundle", "docs", "defragment-provenance-labels-compose.md");
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md",
);
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3",
  "deployment-variance-operator-checklist.md",
);

const GUIDE_MARKERS = [
  "REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3",
  "## Proof boundary",
  "## Record shape",
  "## When to patch",
  "## Label mapping",
  "## Anti-patterns",
  "## Pair-read",
  "## CITDP prompt",
  "defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md",
  "defragment-provenance-labels-compose.md",
  "pre-handoff-verification-charter.md",
  "tied_checklist_gate_validate",
  "not_measured",
  "deployment_context_variances",
];

describe("defragment deployment variance envelope compose [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3]", () => {
  it("compose guide exists with required sections", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    for (const marker of GUIDE_MARKERS) {
      assert.ok(text.includes(marker), `guide missing marker: ${marker}`);
    }
  });

  it("client-development-index Quick reads links compose guide and deployment comparison", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(
      text.includes("defragment-deployment-variance-envelope-compose.md"),
      "client-development-index missing variance compose guide",
    );
    assert.ok(
      text.includes("defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md"),
      "client-development-index missing deployment comparison link",
    );
    assert.ok(
      text.includes("REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3"),
      "client-development-index missing REQ token",
    );
  });

  it("operator checklist exists with compose and comparison links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    assert.ok(text.includes("defragment-deployment-variance-envelope-compose.md"));
    assert.ok(text.includes("defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md"));
  });

  it("deployment comparison reciprocal names REQ and variance compose", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(
      text.includes("REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3"),
      "comparison missing REQ back-link",
    );
    assert.ok(
      text.includes("defragment-deployment-variance-envelope-compose.md"),
      "comparison missing variance compose link",
    );
  });

  it("provenance compose pair-read cross-links deployment variance guide", () => {
    const text = fs.readFileSync(provenancePath, "utf8");
    assert.ok(
      text.includes("defragment-deployment-variance-envelope-compose.md"),
      "provenance compose missing deployment variance pair-read",
    );
  });
});