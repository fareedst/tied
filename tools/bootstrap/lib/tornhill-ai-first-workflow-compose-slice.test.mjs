/**
 * [REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3] Tornhill AI-first workflow compose slice on Farley guide.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "farley-executable-spec-compose.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const checklistPath = path.join(
  repoRoot,
  "tied-project",
  "working",
  "REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3",
  "inspectable-boundary-operator-checklist.md",
);
const comparisonPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md",
);
const stubPath = path.join(
  repoRoot,
  "docs",
  "comparisons",
  "adamtornhill-ai-first-workflows-strategic-weapon.md",
);

const GUIDE_MARKERS = [
  "REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3",
  "REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3",
  "## Inspectable boundary tests (Tornhill literacy)",
  "## E2E-as-design vs TIED test order",
  "## Protect tests in client repos",
  "adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md",
  "adamtornhill-ai-first-workflows-strategic-weapon.md",
  "ai-sdlc-atdd-software-factory-vs-tied.md",
  "dave-farley-spec-must-be-executable-vs-tied-agent-management.md",
  "not_measured",
  "tied_checklist_gate_validate",
  "PROC-TIED_DEV_CYCLE",
];

const FORBIDDEN_GUIDE_PATTERNS = [/100%\s+coverage.*mandatory.*TIED/i, /mandatory\s+TIED\s+policy.*100%\s+coverage/i];

describe("tornhill ai-first workflow compose slice [REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3]", () => {
  it("shared compose guide includes Tornhill slice markers", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    assert.match(text, /^# Farley executable specification — compose guide/m, "H1 title must stay unchanged");
    for (const marker of GUIDE_MARKERS) {
      assert.ok(text.includes(marker), `guide missing marker: ${marker}`);
    }
    for (const pattern of FORBIDDEN_GUIDE_PATTERNS) {
      assert.doesNotMatch(text, pattern, `forbidden phrasing in guide: ${pattern}`);
    }
  });

  it("client-development-index Quick reads links Tornhill compose literacy", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(
      text.includes("REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3"),
      "client-development-index missing Tornhill REQ token",
    );
    assert.ok(
      text.includes("adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md"),
      "client-development-index missing Tornhill comparison link",
    );
    assert.ok(
      text.includes("farley-executable-spec-compose.md"),
      "client-development-index missing compose guide link",
    );
  });

  it("inspectable-boundary checklist exists with compose and comparison links", () => {
    assert.ok(fs.existsSync(checklistPath), `missing checklist: ${checklistPath}`);
    const text = fs.readFileSync(checklistPath, "utf8");
    const rowMatches = text.match(/^\|/gm) ?? [];
    assert.ok(rowMatches.length >= 7, "checklist needs header + min five operator rows");
    assert.ok(
      text.includes("farley-executable-spec-compose.md"),
      "checklist missing compose guide link",
    );
    assert.ok(
      text.includes("adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md"),
      "checklist missing Tornhill comparison link",
    );
  });

  it("Tornhill comparison Phase 1 Implemented and names REQ", () => {
    const text = fs.readFileSync(comparisonPath, "utf8");
    assert.ok(
      text.includes("REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3"),
      "comparison missing REQ back-link",
    );
    assert.ok(
      /\|\s*\*\*1\*\*\s*\|[^|]*\|\s*\*\*Implemented\*\*/.test(text),
      "comparison Phase 1 row not Implemented",
    );
    assert.ok(
      text.includes("farley-executable-spec-compose.md"),
      "comparison missing compose guide link",
    );
  });

  it("stub capture notes link compose inspectable boundary section", () => {
    const text = fs.readFileSync(stubPath, "utf8");
    assert.ok(text.includes("farley-executable-spec-compose.md"), "stub missing compose guide link");
    assert.ok(
      /Inspectable boundary|inspectable boundary/i.test(text),
      "stub missing inspectable boundary pointer",
    );
  });
});