/**
 * [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY]
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { describe, it } from "node:test";
import { TIED_REPO_ROOT } from "./constants.mjs";

const GATE_INC = path.join(TIED_REPO_ROOT, "scripts/lib/wf-trial-phase-handoff-gate.inc.sh");

describe("wf trial pseudocode advisory [REQ-WF_TRIAL_NL_PREDICTABILITY]", () => {
  it("T-WF-NLP-PSE-01 advisory hook exit 0 without sidecar", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "wf-pse-"));
    try {
      const token = "REQ-PSEUDO-ADV-FIXTURE";
      const implDir = path.join(tmp, "tied-project/implementation-decisions");
      fs.mkdirSync(implDir, { recursive: true });
      fs.mkdirSync(path.join(tmp, "tied-project/working", token, "evidence"), { recursive: true });
      fs.writeFileSync(
        path.join(tmp, "tied-project/working", token, "evidence/phase-handoff-add-feature.md"),
        `request_token: ${token}\n`,
      );
      const bash = `
        # shellcheck source=scripts/lib/wf-trial-phase-handoff-gate.inc.sh
        source "${GATE_INC}"
        export WF_TRIAL_PSEUDOCODE_ADVISORY=1
        wf_trial_pseudocode_advisory_check "${tmp}" "${TIED_REPO_ROOT}"
      `;
      const r = spawnSync("bash", ["-c", bash], {
        cwd: TIED_REPO_ROOT,
        encoding: "utf8",
        env: { ...process.env, WF_TRIAL_SKIP_PHASE_HANDOFF_GATE: "1" },
      });
      assert.equal(r.status, 0, r.stderr);
      assert.match(r.stderr, /WF_TRIAL_PSEUDOCODE_VALIDATE|skip|no sidecar|DIAGNOSTIC/);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});