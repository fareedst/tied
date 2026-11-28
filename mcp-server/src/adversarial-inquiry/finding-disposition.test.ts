// [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION] [REQ-TIED_ADVERSARIAL_INQUIRY]
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { applyFindingDisposition } from "./finding-disposition.js";

async function writeMiniLedger(dir: string, findingId: string) {
  const ledger = path.join(dir, "finding-ledger.jsonl");
  const gate = path.join(dir, "gate-result.json");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(
    ledger,
    `${JSON.stringify({
      schemaVersion: "adversarial-inquiry-finding.v1",
      kind: "finding",
      finding: {
        id: findingId,
        lifecycle: "observed",
        message: "m",
        obligationId: "REQ-FIXTURE#x",
        blockRevision: "report",
        dimension: "semantic_fidelity",
        evidenceRefs: [],
        proofBoundary: "semantic_fidelity",
      },
    })}\n`,
    "utf8",
  );
  await fs.writeFile(gate, JSON.stringify({ verdict: "PASS" }), "utf8");
  return { ledger };
}

describe("applyFindingDisposition [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION]", () => {
  it("T5: applies disposition and returns artifact_hash", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = path.join(root, "working", req, "adversarial-inquiry", "phase-verification");
    await writeMiniLedger(phaseDir, "abc123");
    const result = await applyFindingDisposition({
      repository_root: root,
      request_token: req,
      phase: "verification",
      run_id: "run-1",
      scope_hash: "scope-1",
      dispositions: [{ finding_id: "abc123", to_lifecycle: "accepted" }],
    });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.ok(result.artifact_hash.length > 0);
    assert.equal(result.disposition_line_count, 1);
    const text = await fs.readFile(path.join(phaseDir, "finding-ledger.jsonl"), "utf8");
    assert.ok(text.includes("\"kind\":\"disposition\""));
  });

  it("T7 bulk rejects when gate verdict not PASS", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = path.join(root, "working", req, "adversarial-inquiry", "phase-verification");
    await writeMiniLedger(phaseDir, "id1");
    await fs.writeFile(path.join(phaseDir, "gate-result.json"), JSON.stringify({ verdict: "UNRELIABLE" }), "utf8");
    const result = await applyFindingDisposition({
      repository_root: root,
      request_token: req,
      phase: "verification",
      run_id: "run-1",
      scope_hash: "scope-1",
      bulk: { mode: "informational_observed", gate_verdict: "PASS" },
    });
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.code, "BULK_GATE_MISMATCH");
  });
});