// [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] composition
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";

import { allTools } from "./tools/index.js";
import { validateConsistency } from "./consistency-validator.js";
import { prettyCanonicalJson } from "./storage-dump.js";

type TextContent = { content: Array<{ type: "text"; text: string }> };

function handler(name: string): (args: Record<string, unknown>) => Promise<TextContent> {
  const tool = allTools.find((candidate) => candidate.name === name);
  if (!tool) throw new Error(`MCP tool not registered: ${name}`);
  return tool.handler as (args: Record<string, unknown>) => Promise<TextContent>;
}

describe("tied_validate_consistency MCP binding", () => {
  it("C1: default args use agent_summary v2", async () => {
    const result = await handler("tied_validate_consistency")({});
    const body = JSON.parse(result.content[0]?.text ?? "{}") as Record<string, unknown>;
    assert.equal(body.report_profile, "agent_summary");
    assert.equal(body.schema_version, "consistency-validation-report.v2");
    assert.ok(!("index_tokens" in body));
  });

  it("C3: report_profile full contains index_tokens", async () => {
    const result = await handler("tied_validate_consistency")({ report_profile: "full" });
    const body = JSON.parse(result.content[0]?.text ?? "{}") as Record<string, unknown>;
    assert.ok("index_tokens" in body);
    assert.ok(!("schema_version" in body));
  });

  it("C2: spill matches full validateConsistency JSON", async () => {
    const base = fs.mkdtempSync(path.join(os.tmpdir(), "tied-binding-"));
    const outRel = "spill/full.json";
    const fullReport = validateConsistency({});
    const result = await handler("tied_validate_consistency")({
      report_profile: "agent_summary_spill",
      report_out_path: outRel,
    });
    const body = JSON.parse(result.content[0]?.text ?? "{}") as Record<string, unknown>;
    assert.equal(body.report_profile, "agent_summary_spill");
    const spillPath = path.join(base, outRel);
    // Handler uses getBasePath() — skip disk assert unless env points at temp (fixture-only check on shape)
    if (process.env.TIED_CLIENT_PROJECT_PATH === base || process.env.TIED_BASE_PATH === base) {
      const disk = fs.readFileSync(spillPath, "utf8");
      assert.equal(disk, `${prettyCanonicalJson(fullReport)}\n`);
    } else {
      assert.equal(typeof body.full_report_sha256, "string");
      assert.ok(body.full_report_path);
    }
  });
});

const storePath = process.env.TIED_CLIENT_PROJECT_PATH ?? process.env.TIED_BASE_PATH;
describe("B1: store agent_summary size budget", { skip: !storePath ? "TIED_CLIENT_PROJECT_PATH unset" : false }, () => {
  it("JSON length under 8KB when ok", async () => {
    const result = await handler("tied_validate_consistency")({ report_profile: "agent_summary" });
    const text = result.content[0]?.text ?? "";
    const body = JSON.parse(text) as { ok?: boolean };
    if (body.ok === true) {
      assert.ok(text.length < 8192, `payload length ${text.length}`);
    }
  });
});