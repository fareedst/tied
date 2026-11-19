/**
 * [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] AWS MCHC harness arena compose doc.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "aws-mchc-harness-arena-compose.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const taxonomyPath = path.join(repoRoot, "tied-project", "vocab", "harness-platform-taxonomy.md");
const hmepPath = path.join(repoRoot, "tied-project", "vocab", "harness-model-eval.md");
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3",
  "harness-arena-operator-checklist.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "aws-multi-coding-harness-compare-vs-tied-agent-management.md",
);
const stubPath = path.join(repoRoot, "docs", "comparisons", "aws-multi-coding-harness-compare.md");

const GUIDE_MARKERS = [
  "REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3",
  "## Proof boundary",
  "## Scope slice",
  "## Three-harness arena vs TIED delivery",
  "## Strands evals vs tied_verify",
  "## Approval mailboxes and AUTO_APPROVE",
  "## HMEP and harness trace compose",
  "## Isolation and client infra (Defer)",
  "## Pair-read",
  "## CITDP prompt",
  "## Anti-patterns",
  "aws-multi-coding-harness-compare-vs-tied-agent-management.md",
  "langchain-harness-engineering-vs-tied-agent-management.md",
  "traefik-harness-platform-vs-tied-agent-management.md",
  "tied_checklist_gate_validate",
  "tied_verify",
  "not_measured",
];

const FORBIDDEN_GUIDE_PATTERNS = [
  /Strands.*replaces.*tied_verify/i,
  /mandatory MCHC in stdd/i,
];

describe("aws mchc harness arena compose [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3]", () => {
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
      text.includes("aws-mchc-harness-arena-compose.md"),
      "client-development-index missing compose guide link",
    );
    assert.ok(
      text.includes("aws-multi-coding-harness-compare-vs-tied-agent-management.md"),
      "client-development-index missing MCHC comparison link",
    );
    assert.ok(
      text.includes("REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3"),
      "client-development-index missing REQ token",
    );
  });

  it("harness arena checklist exists with guide and comparison links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    const rowMatches = text.match(/^\|/gm) ?? [];
    assert.ok(rowMatches.length >= 7, "checklist needs header + min five operator rows");
    assert.ok(text.includes("aws-mchc-harness-arena-compose.md"), "checklist missing compose guide link");
    assert.ok(
      text.includes("aws-multi-coding-harness-compare-vs-tied-agent-management.md"),
      "checklist missing comparison link",
    );
  });

  it("harness-platform-taxonomy documents external harness arena compose cross-link", () => {
    const text = fs.readFileSync(taxonomyPath, "utf8");
    assert.ok(
      text.includes("External harness arena (MCHC compose)"),
      "taxonomy missing external harness arena subsection",
    );
    assert.ok(text.includes("aws-mchc-harness-arena-compose.md"), "taxonomy missing compose guide link");
    assert.ok(text.includes("REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3"), "taxonomy missing REQ token");
    assert.ok(
      /external harness arena/.test(text) && text.includes("| external harness arena |"),
      "taxonomy alphabetical index missing external harness arena",
    );
  });

  it("harness-model-eval documents MCHC arena compose cross-link", () => {
    const text = fs.readFileSync(hmepPath, "utf8");
    assert.ok(
      text.includes("External harness arena (MCHC compose)"),
      "harness-model-eval missing MCHC compose subsection",
    );
    assert.ok(text.includes("aws-mchc-harness-arena-compose.md"), "harness-model-eval missing compose guide link");
    assert.ok(text.includes("REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3"), "harness-model-eval missing REQ token");
  });

  it("comparison Wave 3 Phase 1 Implemented and names REQ", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(text.includes("REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3"), "comparison missing REQ back-link");
    assert.ok(
      /\|\s*\*\*1\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 1 row not Implemented",
    );
    assert.ok(text.includes("aws-mchc-harness-arena-compose.md"), "comparison missing compose guide link");
  });

  it("stub capture notes link compose Strands arena section", () => {
    const text = fs.readFileSync(stubPath, "utf8");
    assert.ok(text.includes("aws-mchc-harness-arena-compose.md"), "stub missing compose guide link");
    assert.ok(/Strands|arena|three-harness/i.test(text), "stub missing arena pointer");
  });
});