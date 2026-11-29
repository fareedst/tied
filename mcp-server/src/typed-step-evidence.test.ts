// [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT] [REQ-TIED_ADVERSARIAL_INQUIRY]
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { validateTypedStepEvidence } from "./typed-step-evidence.js";

function disposition(step: Record<string, unknown>): string | undefined {
  return typeof step.disposition === "string" ? step.disposition : undefined;
}

describe("validateTypedStepEvidence [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]", () => {
  it("T1: integrated unit-test-red with file_path only → missing_typed_evidence", () => {
    const result = validateTypedStepEvidence({
      depth: "integrated",
      disposition,
      tracker: {
        steps: [{
          slug: "unit-test-red",
          disposition: "completed",
          evidence_refs: [{ kind: "file_path", path: "evidence/foo.md" }],
        }],
      },
    });
    assert.ok(
      result.advisoryDiagnostics.some((d) => d.startsWith("missing_typed_evidence:unit-test-red")),
    );
  });

  it("T2: valid derivation_record satisfies independent-oracle", () => {
    const result = validateTypedStepEvidence({
      depth: "integrated",
      disposition,
      tracker: {
        steps: [{
          slug: "independent-oracle",
          disposition: "completed",
          evidence_refs: [{
            kind: "derivation_record",
            req_ids: ["REQ-A"],
            arch_ids: ["ARCH-A"],
            sidecar_not_read: true,
            deriving_session_id: "sess-derive",
            implementing_session_id: "sess-impl",
            derived_cases: [{ expected: "throws on bad input" }],
          }],
        }],
      },
    });
    assert.equal(
      result.advisoryDiagnostics.some((d) => d.startsWith("missing_typed_evidence:independent-oracle")),
      false,
    );
  });

  it("T3: same session id on derivation_record → invalid_derivation_record", () => {
    const result = validateTypedStepEvidence({
      depth: "integrated",
      disposition,
      tracker: {
        steps: [{
          slug: "independent-oracle",
          disposition: "completed",
          evidence_refs: [{
            kind: "derivation_record",
            req_ids: ["REQ-A"],
            arch_ids: ["ARCH-A"],
            sidecar_not_read: true,
            deriving_session_id: "sess-1",
            implementing_session_id: "sess-1",
            derived_cases: [{ expected: "x" }],
          }],
        }],
      },
    });
    assert.ok(result.advisoryDiagnostics.includes("invalid_derivation_record:independent-oracle"));
  });

  it("T7: minimal depth skips typed contracts", () => {
    const result = validateTypedStepEvidence({
      depth: "minimal",
      disposition,
      tracker: {
        steps: [{
          slug: "unit-test-red",
          disposition: "completed",
          evidence_refs: [{ kind: "file_path", path: "evidence/foo.md" }],
        }],
      },
    });
    assert.equal(result.advisoryDiagnostics.length, 0);
  });
});