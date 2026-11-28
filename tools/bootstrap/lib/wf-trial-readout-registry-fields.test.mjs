/**
 * [REQ-WF_TRIAL_SUMMARIES_PUBLISH] orchestrator manifest run-time hydration
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { describe, it } from "node:test";

import {
  loadReadoutRegistryFields,
  parseWallSeconds,
  resolveOrchestratorRunTimeSeconds,
} from "./wf-trial-readout-registry-fields.mjs";

describe("wf-trial-readout-registry-fields run time", () => {
  it("parseWallSeconds still prefers readout prose", () => {
    assert.equal(parseWallSeconds("Orchestrator exit **0**; wall **661s**."), "661");
  });

  it("hydrates from client orchestrator manifest when readout omits wall", async () => {
    const clientRoot = await fs.promises.mkdtemp(
      path.join(os.tmpdir(), "wf-readout-rt-"),
    );
    const manifestDir = path.join(
      clientRoot,
      "tied-project/working/wf-trial-orchestrator-run/evidence",
    );
    await mkdir(manifestDir, { recursive: true });
    await writeFile(
      path.join(manifestDir, "wf-trial-orchestrator-run.v1.json"),
      JSON.stringify({
        started_at: "2026-11-27T20:55:03.000Z",
        finished_at: "2026-11-27T20:59:26.000Z",
        exit_code: 0,
      }),
    );

    const storeRoot = await fs.promises.mkdtemp(
      path.join(os.tmpdir(), "wf-readout-store-"),
    );
    const readouts = path.join(
      storeRoot,
      "docs/agent-harness-evaluation/readouts",
    );
    await mkdir(readouts, { recursive: true });
    const basename =
      "trial-readout-PROMPT-WF-01-claudehaiku55low-1798999999-wf-agentstream-wf-01-claude-claudehaiku55low.md";
    const markdown = `# Trial readout

| Field | Value |
| --- | --- |
| **Client root** | \`${clientRoot}\` |
| **Harness** | \`claude-agentstream-four-phase\` |
| **Model slug** | \`claude-haiku-5-5\` |

Orchestrator **exit_code: 0** (no wall prose).

## Session grading

| Dimension | Band | Rationale |
| --- | --- | --- |
| Requirement interpretation | **A** | ok |
| Traceability closure | **A** | ok |
| Test strategy | **A** | ok |
| Algorithm / implementation | **A** | ok |
| Process adherence | **A** | ok |
| Workflow choreography | **A** | ok |
| Methodology learning readout | **A** | ok |
`;
    await writeFile(path.join(readouts, basename), markdown);

    const fields = loadReadoutRegistryFields(storeRoot, basename);
    assert.equal(fields.runTime, "263");
    assert.equal(
      resolveOrchestratorRunTimeSeconds(markdown, basename),
      263,
    );
  });
});