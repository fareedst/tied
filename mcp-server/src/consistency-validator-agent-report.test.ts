import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { ConsistencyReport } from "./consistency-validator.js";
import {
  buildAgentSummarySections,
  CONSISTENCY_REPORT_V2_SCHEMA,
  serializeAgentSummaryV2,
} from "./consistency-report-present.js";

describe("buildAgentSummarySections (migrated from formatConsistencyReportForAgent)", () => {
  const baseReport: ConsistencyReport = {
    ok: false,
    index: { requirements: { valid: true } },
    index_tokens: {
      requirements: {
        tokens: ["REQ-A", "REQ-B"],
        with_detail_file: ["REQ-A"],
        detail_file_exists: ["REQ-A"],
      },
    },
    token_references: [
      {
        kind: "missing_reference",
        token: "REQ-MISSING",
        referenced_by: "REQ-A",
        index: "requirements",
      },
    ],
    traceability: [],
    detail_files: {
      "REQ-A": {
        token: "REQ-A",
        has_file: true,
        ref_issues: [],
      },
      "REQ-B": {
        token: "REQ-B",
        has_file: false,
        ref_issues: [],
        error: "Detail file not found",
      },
    },
    pseudocode: {
      "IMPL-OK": {
        token: "IMPL-OK",
        has_essence_pseudocode: true,
        tokens_in_text: { req: ["REQ-A"], arch: [], impl: [] },
        ref_issues: [],
      },
      "IMPL-BAD": {
        token: "IMPL-BAD",
        has_essence_pseudocode: true,
        missing_token_comments: true,
        tokens_in_text: { req: [], arch: [], impl: [] },
        ref_issues: [],
      },
    },
  };

  it("drops full index_tokens and healthy rows", () => {
    const agent = buildAgentSummarySections(baseReport);
    const text = serializeAgentSummaryV2(baseReport, "agent_summary", {
      generated_at: "t",
      rerun: "r",
    });
    const parsed = JSON.parse(text) as Record<string, unknown>;
    assert.equal(parsed.schema_version, CONSISTENCY_REPORT_V2_SCHEMA);
    assert.equal(agent.index_token_summary.requirements.token_count, 2);
    assert.equal(agent.index_token_summary.requirements.with_detail_file_count, 1);
    assert.ok(!("REQ-A" in agent.detail_files));
    assert.equal(agent.detail_files["REQ-B"]?.error, "Detail file not found");
    assert.ok(!("IMPL-OK" in agent.pseudocode));
    assert.equal(agent.pseudocode["IMPL-BAD"]?.missing_token_comments, true);
    assert.equal((parsed.token_references as unknown[]).length, 1);
    assert.equal(parsed.ok, false);
  });
});