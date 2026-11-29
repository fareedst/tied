/**
 * [REQ-TIED_PROGRAM_TASK_REGISTER] Program task register methodology doc contract.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const templatePath = path.join(repoRoot, "tied-bundle", "templates", "program-task-register.v1.template.md");
const guidePath = path.join(repoRoot, "tied-bundle", "docs", "program-task-register.md");
const placementPath = path.join(repoRoot, "tied-bundle", "docs", "working-artifact-placement.md");
const indexPath = path.join(repoRoot, "tied-bundle", "docs", "client-development-index.md");
const checklistPath = path.join(repoRoot, "tied-bundle", "docs", "agent-req-implementation-checklist.yaml");

const TEMPLATE_MARKERS = [
  "Purpose and boundaries",
  "Priority bands",
  "Per-scope status snapshot",
  "Maintenance rules",
  "Completed (archive)",
  "Quick links",
];

describe("program task register methodology [REQ-TIED_PROGRAM_TASK_REGISTER]", () => {
  it("ships template with required sections", () => {
    assert.ok(fs.existsSync(templatePath), `missing template: ${templatePath}`);
    const text = fs.readFileSync(templatePath, "utf8");
    for (const marker of TEMPLATE_MARKERS) {
      assert.ok(text.includes(marker), `template missing marker: ${marker}`);
    }
    assert.ok(
      text.includes("fb-mx2cyc06-sogdw9") || text.includes("fb-mx2cybzz-mktbjh"),
      "template missing feedback witness ids",
    );
  });

  it("ships operator guide with proof boundary", () => {
    assert.ok(fs.existsSync(guidePath), `missing guide: ${guidePath}`);
    const text = fs.readFileSync(guidePath, "utf8");
    assert.ok(text.includes("Proof boundary"), "guide missing Proof boundary section");
    assert.ok(text.includes("program-task-register.v1.template.md"), "guide missing template link");
    assert.ok(text.includes("working-artifact-placement"), "guide missing placement cross-link");
  });

  it("documents PROGRAM-TASK-REGISTER in working-artifact-placement", () => {
    const text = fs.readFileSync(placementPath, "utf8");
    assert.ok(text.includes("PROGRAM-TASK-REGISTER.md"), "placement missing register path");
  });

  it("indexes program register in client-development-index", () => {
    const text = fs.readFileSync(indexPath, "utf8");
    assert.ok(
      text.includes("program-task-register") || text.includes("Program task register"),
      "client-development-index missing register row",
    );
  });

  it("wires PROC or reconcile sub-procedure in checklist yaml", () => {
    const text = fs.readFileSync(checklistPath, "utf8");
    assert.ok(
      text.includes("PROC-PROGRAM_TASK_REGISTER") || text.includes("sub-program-register-reconcile"),
      "checklist missing PROC or sub-program-register-reconcile",
    );
  });
});