/**
 * [REQ-TIED_VISUALIZATION_REPORT_BACKLOG] Backlog validator contract tests.
 */
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import {
  BACKLOG_REL,
  parseBacklogTables,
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
});