// [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION] [REQ-TIED_ADVERSARIAL_INQUIRY]
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { validateFindingDisposition } from "../checklist-validator.js";
import { applyFindingDisposition } from "./finding-disposition.js";

function runArtifactDir(root: string, req: string, phase: string, runId: string): string {
  return path.join(root, "working", req, "adversarial-inquiry", `phase-${phase}`, `run-${runId}`);
}

async function writeMiniLedger(dir: string, findingId: string, informational = true) {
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
        kind: informational ? "informational" : "reliability",
        lifecycle: "observed",
        message: "m",
        obligationId: "REQ-FIXTURE#x",
        blockRevision: "report",
        dimension: "semantic_fidelity",
        evidenceRefs: [],
        proofBoundary: informational ? "tag_bound_semantic" : "semantic_fidelity",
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
    const phaseDir = runArtifactDir(root, req, "verification", "run-1");
    await writeMiniLedger(phaseDir, "abc123");
    const result = await applyFindingDisposition({
      repository_root: root,
      request_token: req,
      phase: "verification",
      run_id: "run-1",
      scope_hash: "scope-1",
      dispositions: [{ finding_id: "abc123", to_lifecycle: "accepted", sponsor_ref: "sponsor@example" }],
    });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.ok(result.artifact_hash.length > 0);
    assert.equal(result.disposition_line_count, 1);
    const text = await fs.readFile(path.join(phaseDir, "finding-ledger.jsonl"), "utf8");
    assert.ok(text.includes("\"kind\":\"disposition\""));
  });

  it("T-DISP-E03: non-bulk accept without sponsor_ref returns SPONSOR_REF_REQUIRED", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = runArtifactDir(root, req, "verification", "run-1");
    await writeMiniLedger(phaseDir, "abc123");
    const result = await applyFindingDisposition({
      repository_root: root,
      request_token: req,
      phase: "verification",
      run_id: "run-1",
      scope_hash: "scope-1",
      dispositions: [{ finding_id: "abc123", to_lifecycle: "accepted" }],
    });
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.code, "SPONSOR_REF_REQUIRED");
  });

  it("T-DISP-E01: future accepted_risk_expires_at yields validateFindingDisposition ok", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = runArtifactDir(root, req, "verification", "run-1");
    await writeMiniLedger(phaseDir, "abc123");
    const future = new Date(Date.now() + 86_400_000).toISOString();
    await applyFindingDisposition({
      repository_root: root,
      request_token: req,
      phase: "verification",
      run_id: "run-1",
      scope_hash: "scope-1",
      dispositions: [{
        finding_id: "abc123",
        to_lifecycle: "accepted",
        sponsor_ref: "sponsor@example",
        accepted_risk_expires_at: future,
      }],
    });
    const ledger = await fs.readFile(path.join(phaseDir, "finding-ledger.jsonl"), "utf8");
    const result = validateFindingDisposition({ findingLedger: ledger, gatePolicy: "advisory" });
    assert.equal(result.ok, true);
    assert.equal(result.diagnostics.includes("accepted_risk_expired"), false);
  });

  it("T-DISP-E02: expired accepted risk surfaces advisory accepted_risk_expired", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = runArtifactDir(root, req, "verification", "run-1");
    await writeMiniLedger(phaseDir, "abc123");
    const past = new Date(Date.now() - 86_400_000).toISOString();
    await applyFindingDisposition({
      repository_root: root,
      request_token: req,
      phase: "verification",
      run_id: "run-1",
      scope_hash: "scope-1",
      dispositions: [{
        finding_id: "abc123",
        to_lifecycle: "accepted",
        sponsor_ref: "sponsor@example",
        accepted_risk_expires_at: past,
      }],
    });
    const ledger = await fs.readFile(path.join(phaseDir, "finding-ledger.jsonl"), "utf8");
    const result = validateFindingDisposition({ findingLedger: ledger, gatePolicy: "advisory" });
    assert.equal(result.ok, true);
    assert.ok(result.advisoryDiagnostics?.includes("accepted_risk_expired"));
  });

  it("T-DISP-E04: bulk still applies and records gate_snapshot_id", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = runArtifactDir(root, req, "verification", "run-1");
    await writeMiniLedger(phaseDir, "id1");
    const result = await applyFindingDisposition({
      repository_root: root,
      request_token: req,
      phase: "verification",
      run_id: "run-1",
      scope_hash: "scope-1",
      bulk: { mode: "informational_observed", gate_verdict: "PASS" },
    });
    assert.equal(result.ok, true);
    const text = await fs.readFile(path.join(phaseDir, "finding-ledger.jsonl"), "utf8");
    assert.ok(text.includes("\"gate_snapshot_id\""));
  });

  it("T-typed-T4 bulk rejects when reliability observed present", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = runArtifactDir(root, req, "verification", "run-1");
    await fs.mkdir(phaseDir, { recursive: true });
    await fs.writeFile(
      path.join(phaseDir, "finding-ledger.jsonl"),
      `${JSON.stringify({
        schemaVersion: "adversarial-inquiry-finding.v1",
        kind: "finding",
        finding: {
          id: "r1",
          kind: "reliability",
          lifecycle: "observed",
          message: "m",
          obligationId: "O",
          blockRevision: "r",
          dimension: "semantic_fidelity",
          evidenceRefs: [],
          proofBoundary: "semantic_fidelity",
        },
      })}\n`,
      "utf8",
    );
    await fs.writeFile(path.join(phaseDir, "gate-result.json"), JSON.stringify({ verdict: "PASS" }), "utf8");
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
    assert.equal(result.code, "BULK_NON_INFORMATIONAL_OBSERVED");
  });

  it("T7 bulk rejects when gate verdict not PASS", async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), "disp-"));
    const req = "REQ-FIXTURE-DISP";
    const phaseDir = runArtifactDir(root, req, "verification", "run-1");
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