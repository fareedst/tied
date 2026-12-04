/**
 * [REQ-TIED_VISUALIZATION_REPORT_BACKLOG] Backlog validator contract tests.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import {
  assertMachineMcpP0Shipped,
  assertP1PerspectiveHeadings,
  assertSponsorSkillsP1Shipped,
  BACKLOG_REL,
  parseBacklogTables,
  parseMachineMcpP0Rows,
  parseSponsorSkillsP1Rows,
  validateVisualizationReportBacklog,
} from "./visualization-report-backlog-validate.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");

describe("visualization-report-backlog [REQ-TIED_VISUALIZATION_REPORT_BACKLOG]", () => {
  it("validates IMPLEMENTATION-BACKLOG.md rows and wiring", () => {
    const result = validateVisualizationReportBacklog(repoRoot);
    if (!result.ok) {
      assert.fail(result.errors.join("\n"));
    }
    assert.ok(result.rowCount >= 20, `rowCount ${result.rowCount}`);
  });

  it("parses frozen table header", () => {
    const sample = `| id | title | class | status | priority | generator | evidence_path | owner | proof_note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VRB-TEST-01 | Test | machine_json | suggested | P0 | manual | docs/README.md | REQ-TIED_VISUALIZATION_REPORT_BACKLOG | advisory |`;
    const rows = parseBacklogTables(sample);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].id, "VRB-TEST-01");
  });

  it("backlog path is under catalog slug", () => {
    assert.ok(BACKLOG_REL.includes("code-understanding-presentation-catalog"));
  });

  it("P1 perspective headings exist in stdd-workflows [P1-S2]", () => {
    const gate = assertP1PerspectiveHeadings(repoRoot);
    if (!gate.ok) {
      assert.fail(`missing perspective headings: ${gate.missing.join(", ")}`);
    }
  });

  it("all Sponsor and skills P1 rows are shipped [P1-S3]", () => {
    const markdown = fs.readFileSync(path.join(repoRoot, BACKLOG_REL), "utf8");
    const p1Rows = parseSponsorSkillsP1Rows(markdown);
    assert.ok(p1Rows.length >= 20, `expected >=20 Sponsor/skills P1 rows, got ${p1Rows.length}`);
    const gate = assertSponsorSkillsP1Shipped(repoRoot);
    if (!gate.ok) {
      assert.fail(
        `Sponsor/skills P1 gate: not shipped: ${gate.partialIds.join(", ") || "(no rows)"}`,
      );
    }
  });

  it("all Machine and MCP P0 rows are shipped [P0-S3]", () => {
    const markdown = fs.readFileSync(path.join(repoRoot, BACKLOG_REL), "utf8");
    const p0Rows = parseMachineMcpP0Rows(markdown);
    assert.equal(p0Rows.length, 20, `expected 20 Machine/MCP P0 rows, got ${p0Rows.length}`);
    const gate = assertMachineMcpP0Shipped(repoRoot);
    if (!gate.ok) {
      assert.fail(
        `Machine/MCP P0 gate: not shipped: ${gate.partialIds.join(", ") || "(no rows)"}`,
      );
    }
  });
});