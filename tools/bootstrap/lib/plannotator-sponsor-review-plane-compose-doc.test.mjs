/**
 * [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] Plannotator sponsor review plane compose doc.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "plannotator-sponsor-review-plane-compose.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const taxonomyPath = path.join(repoRoot, "tied-project", "vocab", "harness-platform-taxonomy.md");
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3",
  "sponsor-review-plane-operator-checklist.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "plannotator-review-inbox-vs-tied-agent-management.md",
);
const stubPath = path.join(repoRoot, "docs", "comparisons", "plannotator-review-inbox.md");

const GUIDE_MARKERS = [
  "REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3",
  "## Proof boundary",
  "## Scope slice",
  "## Plan hooks vs refine-plan",
  "## Inbox and tied_sponsor_questions",
  "## Dual MCP seam",
  "## Sharing and working artifacts",
  "## Pair-read",
  "## CITDP prompt",
  "## Anti-patterns",
  "plannotator-review-inbox-vs-tied-agent-management.md",
  "traefik-harness-platform-vs-tied-agent-management.md",
  "cursor-harness-engineering-vs-tied-agent-management.md",
  "claude-code-team-code-review-vs-tied.md",
  "tied_checklist_gate_validate",
  "tied_config_get_base_path",
  "tied_sponsor_questions",
  "not_measured",
];

const FORBIDDEN_GUIDE_PATTERNS = [
  /approve.*replaces.*tied_checklist_gate_validate/i,
  /mandatory Plannotator in stdd/i,
];

describe("plannotator sponsor review plane compose [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3]", () => {
  it("compose guide exists with required sections", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    for (const marker of GUIDE_MARKERS) {
      assert.ok(text.includes(marker), `guide missing marker: ${marker}`);
    }
    for (const pattern of FORBIDDEN_GUIDE_PATTERNS) {
      assert.doesNotMatch(text, pattern, `forbidden phrasing: ${pattern}`);
    }
  });

  it("client-development-index Quick reads links compose guide and comparisons", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(
      text.includes("plannotator-sponsor-review-plane-compose.md"),
      "client-development-index missing compose guide link",
    );
    assert.ok(
      text.includes("plannotator-review-inbox-vs-tied-agent-management.md"),
      "client-development-index missing Plannotator comparison link",
    );
    assert.ok(
      text.includes("REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3"),
      "client-development-index missing REQ token",
    );
  });

  it("sponsor review plane checklist exists with guide and comparison links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    const rowMatches = text.match(/^\|/gm) ?? [];
    assert.ok(rowMatches.length >= 7, "checklist needs header + min five operator rows");
    assert.ok(
      text.includes("plannotator-sponsor-review-plane-compose.md"),
      "checklist missing compose guide link",
    );
    assert.ok(
      text.includes("plannotator-review-inbox-vs-tied-agent-management.md"),
      "checklist missing comparison link",
    );
  });

  it("harness-platform-taxonomy documents sponsor review plane compose cross-link", () => {
    const text = fs.readFileSync(taxonomyPath, "utf8");
    assert.ok(
      text.includes("Sponsor review plane (Plannotator compose)"),
      "taxonomy missing sponsor review plane subsection",
    );
    assert.ok(
      text.includes("plannotator-sponsor-review-plane-compose.md"),
      "taxonomy missing compose guide link",
    );
    assert.ok(
      text.includes("REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3"),
      "taxonomy missing REQ token",
    );
    assert.ok(
      /sponsor review plane/.test(text) && text.includes("| sponsor review plane |"),
      "taxonomy alphabetical index missing sponsor review plane",
    );
  });

  it("comparison Wave 3 Phase 1 Implemented and names REQ", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(text.includes("REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3"), "comparison missing REQ back-link");
    assert.ok(
      /\|\s*\*\*1\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 1 row not Implemented",
    );
    assert.ok(
      text.includes("plannotator-sponsor-review-plane-compose.md"),
      "comparison missing compose guide link",
    );
  });

  it("stub capture notes link compose plan hooks section", () => {
    const text = fs.readFileSync(stubPath, "utf8");
    assert.ok(
      text.includes("plannotator-sponsor-review-plane-compose.md"),
      "stub missing compose guide link",
    );
    assert.ok(/Plan hooks|plan hooks|sponsor review/i.test(text), "stub missing plan hooks pointer");
  });
});