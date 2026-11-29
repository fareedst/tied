// [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT]
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import type { ConsistencyReport } from "./consistency-validator.js";
import { prettyCanonicalJson } from "./storage-dump.js";
import {
  CONSISTENCY_REPORT_V2_SCHEMA,
  buildAgentSummarySections,
  issueParityFromSummaryText,
  normalizeConsistencyReportProfile,
  presentConsistencyReport,
  resolveReportOutPathUnderBase,
  serializeAgentSummaryV2,
} from "./consistency-report-present.js";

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

describe("normalizeConsistencyReportProfile", () => {
  it("P4: report_format agent aliases agent_summary", () => {
    const r = normalizeConsistencyReportProfile({ report_format: "agent" });
    assert.ok("profile" in r);
    assert.equal(r.profile, "agent_summary");
  });

  it("defaults to agent_summary", () => {
    const r = normalizeConsistencyReportProfile({});
    assert.ok("profile" in r);
    assert.equal(r.profile, "agent_summary");
  });
});

describe("buildAgentSummarySections / P1", () => {
  it("drops index_tokens and healthy rows", () => {
    const sections = buildAgentSummarySections(baseReport);
    assert.equal(sections.index_token_summary.requirements.token_count, 2);
    assert.ok(!("REQ-A" in sections.detail_files));
    assert.equal(sections.detail_files["REQ-B"]?.error, "Detail file not found");
    assert.ok(!("IMPL-OK" in sections.pseudocode));
    assert.equal(sections.pseudocode["IMPL-BAD"]?.missing_token_comments, true);
  });
});

describe("serializeAgentSummaryV2", () => {
  it("P2: head/tail key order", () => {
    const text = serializeAgentSummaryV2(baseReport, "agent_summary", {
      generated_at: "2026-01-01T00:00:00.000Z",
      rerun: "hint",
    });
    assert.match(text, /^\{"schema_version"/);
    assert.ok(text.endsWith('"rerun":"hint"}'));
    const keys = Object.keys(JSON.parse(text) as Record<string, unknown>);
    assert.equal(keys[0], "schema_version");
    assert.equal(keys[keys.length - 1], "rerun");
  });

  it("P1: v2 schema and issue_counts", () => {
    const text = serializeAgentSummaryV2(baseReport, "agent_summary", {
      generated_at: "t",
      rerun: "r",
    });
    const parsed = JSON.parse(text) as Record<string, unknown>;
    assert.equal(parsed.schema_version, CONSISTENCY_REPORT_V2_SCHEMA);
    assert.equal(parsed.report_profile, "agent_summary");
    assert.ok(!("index_tokens" in parsed));
    assert.ok(parsed.index_token_summary);
    assert.ok(parsed.issue_counts);
  });
});

describe("issueParityFromSummaryText P5", () => {
  it("matches full report issue identity", () => {
    const text = serializeAgentSummaryV2(baseReport, "agent_summary", {
      generated_at: "t",
      rerun: "r",
    });
    assert.equal(issueParityFromSummaryText(baseReport, text), true);
  });
});

describe("presentConsistencyReport", () => {
  it("P3: healthy-only corpus has empty issue maps", () => {
    const healthy: ConsistencyReport = {
      ...baseReport,
      ok: true,
      token_references: [],
      detail_files: {},
      shape_issues: [],
      pseudocode: {},
    };
    const presented = presentConsistencyReport(healthy, { basePath: "/tmp" });
    assert.ok(!("error" in presented));
    const body = JSON.parse(presented.text) as Record<string, unknown>;
    assert.equal(body.ok, true);
    assert.deepEqual(body.detail_files, {});
    assert.deepEqual(body.pseudocode, {});
  });

  it("P6: agent_summary_spill without path errors", () => {
    const r = presentConsistencyReport(baseReport, {
      basePath: os.tmpdir(),
      report_profile: "agent_summary_spill",
    });
    assert.ok("error" in r);
    assert.match(r.error, /report_out_path/);
  });

  it("P7: spill path escape rejected", () => {
    const base = fs.mkdtempSync(path.join(os.tmpdir(), "tied-present-"));
    const r = presentConsistencyReport(baseReport, {
      basePath: base,
      report_profile: "agent_summary_spill",
      report_out_path: "../escape.json",
    });
    assert.ok("error" in r);
    assert.match(r.error, /project root/);
  });

  it("spill writes canonical full report", () => {
    const base = fs.mkdtempSync(path.join(os.tmpdir(), "tied-present-"));
    const outRel = "working/spill.json";
    const presented = presentConsistencyReport(baseReport, {
      basePath: base,
      report_profile: "agent_summary_spill",
      report_out_path: outRel,
    });
    assert.ok(!("error" in presented));
    const resolved = resolveReportOutPathUnderBase(base, outRel);
    assert.ok(resolved);
    const disk = fs.readFileSync(resolved, "utf8");
    assert.equal(disk, `${prettyCanonicalJson(baseReport)}\n`);
  });
});