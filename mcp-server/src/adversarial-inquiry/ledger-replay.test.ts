// [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT] [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION]
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  hasUnresolvedObservedLifecycles,
  replayEffectiveFindingLifecycles,
} from "./ledger-replay.js";

const findingLine = (id: string, lifecycle = "observed") =>
  JSON.stringify({
    schemaVersion: "adversarial-inquiry-finding.v1",
    kind: "finding",
    finding: { id, lifecycle, message: "m", obligationId: "O", blockRevision: "r", dimension: "semantic_fidelity", evidenceRefs: [], proofBoundary: "semantic_fidelity" },
  });

const dispositionLine = (targetId: string, toLifecycle: string) =>
  JSON.stringify({
    schemaVersion: "adversarial-inquiry-finding.v1",
    kind: "disposition",
    target_finding_id: targetId,
    to_lifecycle: toLifecycle,
    run_id: "run-1",
    scope_hash: "abc",
    disposed_at: "2026-11-28T00:00:00.000Z",
    disposed_by: "tied_adversarial_inquiry_finding_disposition_apply",
    ledger_hash_before: "before",
  });

describe("ledger-replay [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION]", () => {
  it("T1: disposition clears observed lifecycle", () => {
    const ledger = `${findingLine("f1")}\n${dispositionLine("f1", "accepted")}\n`;
    const map = replayEffectiveFindingLifecycles(ledger);
    assert.equal(map.get("f1"), "accepted");
    assert.equal(hasUnresolvedObservedLifecycles(ledger), false);
  });

  it("T2: observed without disposition stays unresolved", () => {
    const ledger = `${findingLine("f1")}\n`;
    assert.equal(hasUnresolvedObservedLifecycles(ledger), true);
  });

  it("T4: second disposition wins", () => {
    const ledger = `${findingLine("f1")}\n${dispositionLine("f1", "accepted")}\n${dispositionLine("f1", "resolved")}\n`;
    const map = replayEffectiveFindingLifecycles(ledger);
    assert.equal(map.get("f1"), "resolved");
  });

  it("legacy line with nested finding only", () => {
    const ledger = `${JSON.stringify({ finding: { id: "legacy", lifecycle: "observed" } })}\n`;
    assert.equal(hasUnresolvedObservedLifecycles(ledger), true);
  });
});