/**
 * [REQ-TIED_BEND_PROOF_LAWS_WAVE3] Bend law-file compose slice on tests-checker guide.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "tests-vs-checker-backed-claims.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const citdpPolicyPath = path.join(repoRoot, "tied-bundle", "docs", "citdp-policy.md");
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_BEND_PROOF_LAWS_WAVE3",
  "law-file-proof-class-operator-checklist.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "bend-lang-proof-laws-language-vs-tied-agent-management.md",
);
const stubPath = path.join(repoRoot, "docs", "comparisons", "bend-lang-proof-laws-language.md");

const GUIDE_MARKERS = [
  "REQ-TIED_BEND_PROOF_LAWS_WAVE3",
  "REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE",
  "## Law files and productized proof gates (Bend literacy)",
  "## Fast checker loop vs TIED edit loop",
  "## AGENTS.md compose",
  "Law file invariant (client Bend)",
  "LAWS.bend",
  "PROOF.bend",
  "bend-lang-proof-laws-language-vs-tied-agent-management.md",
  "bend-lang-proof-laws-language.md",
  "anthropic-llm-formal-verification-vs-tied-agent-management.md",
  "dave-farley-spec-must-be-executable-vs-tied-agent-management.md",
  "Bend-reported",
  "not_measured",
  "tied_checklist_gate_validate",
  "tied_verify",
  "does not imply",
];

const FORBIDDEN_GUIDE_PATTERNS = [
  /mandatory Bend in stdd/i,
  /bend PROOF\.bend\s+replaces\s+`tied_checklist_gate_validate`/i,
];

describe("bend proof-laws compose slice [REQ-TIED_BEND_PROOF_LAWS_WAVE3]", () => {
  it("shared tests-checker guide includes Bend slice markers", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    assert.match(text, /^# Tests vs checker-backed claims/m, "H1 title must stay unchanged");
    for (const marker of GUIDE_MARKERS) {
      assert.ok(text.includes(marker), `guide missing marker: ${marker}`);
    }
    for (const pattern of FORBIDDEN_GUIDE_PATTERNS) {
      assert.doesNotMatch(text, pattern, `forbidden phrasing in guide: ${pattern}`);
    }
  });

  it("client-development-index Quick reads links Bend compose literacy", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(text.includes("REQ-TIED_BEND_PROOF_LAWS_WAVE3"), "client-development-index missing Bend REQ token");
    assert.ok(
      text.includes("bend-lang-proof-laws-language-vs-tied-agent-management.md"),
      "client-development-index missing Bend comparison link",
    );
    assert.ok(
      text.includes("tests-vs-checker-backed-claims.md"),
      "client-development-index missing compose guide link",
    );
  });

  it("law-file operator checklist exists with compose and comparison links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    const rowMatches = text.match(/^\|/gm) ?? [];
    assert.ok(rowMatches.length >= 7, "checklist needs header + min five operator rows");
    assert.ok(text.includes("tests-vs-checker-backed-claims.md"), "checklist missing compose guide link");
    assert.ok(
      text.includes("bend-lang-proof-laws-language-vs-tied-agent-management.md"),
      "checklist missing Bend comparison link",
    );
  });

  it("citdp-policy references law-file proof-class literacy", () => {
    const text = fs.readFileSync(citdpPolicyPath, "utf8");
    assert.ok(
      text.includes("Law file") || text.includes("law file") || text.includes("law-file"),
      "citdp-policy missing law-file literacy section or bullet",
    );
    assert.ok(
      text.includes("tests-vs-checker-backed-claims.md"),
      "citdp-policy missing tests-checker guide link",
    );
  });

  it("Bend comparison Phase 1 Implemented and names REQ", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(text.includes("REQ-TIED_BEND_PROOF_LAWS_WAVE3"), "comparison missing REQ back-link");
    assert.ok(
      /\|\s*\*\*1\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 1 row not Implemented",
    );
    assert.ok(text.includes("tests-vs-checker-backed-claims.md"), "comparison missing compose guide link");
  });

  it("stub capture notes link tests-checker Bend sections", () => {
    const text = fs.readFileSync(stubPath, "utf8");
    assert.ok(text.includes("tests-vs-checker-backed-claims.md"), "stub missing compose guide link");
    assert.ok(/Law files|law files|Bend literacy/i.test(text), "stub missing Bend literacy pointer");
  });
});