/**
 * [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY]
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { TIED_REPO_ROOT } from "./constants.mjs";

const WF_REF = path.join(TIED_REPO_ROOT, "tools/bundled-record-wf-trial-skill/reference.md");
const BATCH = path.join(
  TIED_REPO_ROOT,
  "docs/agent-harness-evaluation/config/traditional-four-phase-agentstream.yaml",
);

describe("trial readout built-section contract [REQ-WF_TRIAL_NL_PREDICTABILITY]", () => {
  it("T-WF-NLP-RO-02 reference documents What was built slots", () => {
    const body = fs.readFileSync(WF_REF, "utf8");
    assert.match(body, /What was built/i);
    assert.match(body, /surface/);
    assert.match(body, /test_command/);
    assert.match(body, /product_req_confirm/);
  });

  it("T-WF-NLP-RO-02 agentstream refine turn includes RESOLVED_POLICY adjunct for WF-02 and WF-07", () => {
    const body = fs.readFileSync(BATCH, "utf8");
    assert.match(body, /RESOLVED_POLICY/);
    assert.match(body, /PROMPT-WF-02|PROMPT-WF-07|WF-02|WF-07/);
  });
});