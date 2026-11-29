// [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: integrate inquiry into existing checklist slugs with bounded working artifacts and human-approved scoped strict status.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";

import {
  evaluateScopedGate,
  normalizeInquiryActivation,
  persistWorkingArtifacts,
  resolveArtifactPaths,
  sanitizeRunIdSegment,
  type HumanStrictApproval,
} from "./checklist-integration.js";
import { appendFinding, validateStrictEligibility, type FindingLedger } from "./workflow.js";

const TOKENS = {
  req: "REQ-TIED_ADVERSARIAL_INQUIRY",
  arch: "ARCH-TIED_ADVERSARIAL_INQUIRY",
  impl: "IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST",
};

describe("normalizeInquiryActivation [REQ-TIED_ADVERSARIAL_INQUIRY]", () => {
  it("returns undefined for whitespace run_id", () => {
    assert.equal(normalizeInquiryActivation("   ", "verification"), undefined);
  });

  it("trims run_id and accepts valid phase", () => {
    assert.deepEqual(normalizeInquiryActivation("  run-1  ", "verification"), {
      runId: "run-1",
      phase: "verification",
    });
  });
});

const approval: HumanStrictApproval = {
  reviewer: "reviewer@example.test",
  approvedScope: ["obligation-1"],
  thresholds: { precision: 0.9, reviewerAgreement: 0.8 },
  waiverOwner: "owner@example.test",
  waiverExpiry: "2026-12-31",
  rollbackCriteria: "Disable strict policy when two budget breaches occur.",
  approvalRevision: "citdp-rev-1",
  citdpRecord: "CITDP-REQ-TIED_ADVERSARIAL_INQUIRY_CHECKLIST",
};

function eligible() {
  return validateStrictEligibility({
    scope: ["obligation-1"],
    blockingDetectors: ["fidelity"],
    negativeControls: ["fidelity"],
    boundedExecution: true,
    explicitProofBoundaries: true,
    falsePositiveHandling: true,
    waiversOwned: true,
    representativePilot: true,
  });
}

describe("CHECKLIST_INQUIRY_INTEGRATION [REQ-TIED_ADVERSARIAL_INQUIRY]", () => {
  it("keeps the artifact directory confined to working/{REQ}/adversarial-inquiry", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "adversarial-inquiry-"));
    const paths = resolveArtifactPaths({
      repositoryRoot: root,
      requestToken: TOKENS.req,
    });

    assert.equal(
      paths.directory,
      path.join(root, "tied-bundle", "working", TOKENS.req, "adversarial-inquiry"),
    );
    const phasePaths = resolveArtifactPaths({
      repositoryRoot: root,
      requestToken: TOKENS.req,
      phase: "verification",
    });
    assert.equal(
      phasePaths.directory,
      path.join(root, "tied-bundle", "working", TOKENS.req, "adversarial-inquiry", "phase-verification"),
    );
    assert.throws(
      () => resolveArtifactPaths({
        repositoryRoot: root,
        requestToken: "../outside",
      }),
      /invalid request token|unsafe artifact path/,
    );
  });

  it("advisory and strict-candidate policies never block regardless of verdict", () => {
    for (const policy of ["advisory", "strict-candidate"] as const) {
      const result = evaluateScopedGate({
        policy,
        scope: ["obligation-1"],
        verdict: "UNRESOLVED",
        eligibility: eligible(),
      });
      assert.equal(result.blocking, false);
      assert.equal(result.status, "warn");
    }
  });

  it("requires explicit human approval before strict blocking", () => {
    const ineligible = evaluateScopedGate({
      policy: "strict-approved",
      scope: ["obligation-1"],
      verdict: "UNRESOLVED",
      eligibility: eligible(),
    });
    assert.equal(ineligible.blocking, false);
    assert.equal(ineligible.status, "warn");
    assert.ok(ineligible.diagnostics.includes("missing_human_approval"));

    const approved = evaluateScopedGate({
      policy: "strict-approved",
      scope: ["obligation-1"],
      verdict: "UNRESOLVED",
      eligibility: eligible(),
      humanApproval: approval,
    });
    assert.equal(approved.blocking, true);
    assert.equal(approved.status, "blocked");
    assert.equal(approved.approvalRevision, "citdp-rev-1");
  });

  it("persists deterministic snapshots, redacts evidence, and preserves canonical input", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "adversarial-inquiry-artifacts-"));
    const canonical = path.join(root, "tied", "requirements.yaml");
    fs.mkdirSync(path.dirname(canonical), { recursive: true });
    fs.writeFileSync(canonical, "REQ-X:\n  status: Active\n", "utf8");
    const before = fs.readFileSync(canonical, "utf8");
    const ledger: FindingLedger = { findings: [], duplicateLinks: [] };
    appendFinding(ledger, {
      obligationId: "obligation-1",
      blockRevision: "block-rev-1",
      dimension: "semantic_fidelity",
      message: "secret-token observed",
      evidenceRefs: ["test-1"],
      proofBoundary: "semantic_fidelity",
    });

    const input = {
      repositoryRoot: root,
      requestToken: TOKENS.req,
      report: {
        schemaVersion: "adversarial-inquiry-report.v1" as const,
        projectId: "project-1",
        scope: ["obligation-1"],
        graph: { projectId: "project-1", nodes: [], edges: [] },
        findings: [],
        proofBoundaries: ["semantic_fidelity" as const],
        readOnly: true as const,
        canonicalMutation: false as const,
      },
      ledger,
      gate: evaluateScopedGate({
        policy: "advisory",
        scope: ["obligation-1"],
        verdict: "UNRESOLVED",
        eligibility: eligible(),
      }),
      provenance: {
        schemaVersion: "adversarial-inquiry-provenance.v1",
        observations: [{ id: "test-1", secret: "secret-token" }],
      },
      redact: ["secret-token"],
    };

    const first = await persistWorkingArtifacts(input);
    const second = await persistWorkingArtifacts(input);
    assert.deepEqual(first, second);
    assert.equal(fs.readFileSync(canonical, "utf8"), before);
    assert.match(fs.readFileSync(first.obligationReport, "utf8"), /adversarial-inquiry-report\.v1/);
    assert.doesNotMatch(fs.readFileSync(first.evidenceProvenance, "utf8"), /secret-token/);
    const provenanceDoc = JSON.parse(fs.readFileSync(first.evidenceProvenance, "utf8")) as {
      provenance: Record<string, string>;
    };
    assert.equal(provenanceDoc.provenance.request_token, TOKENS.req);
    assert.equal(provenanceDoc.provenance.command, "tied_adversarial_inquiry_run");
    assert.ok(provenanceDoc.provenance.run_id);
    assert.equal(
      fs.readFileSync(first.findingLedger, "utf8").trim().split("\n").length,
      1,
    );
  });

  it("writes complete provenance identity for phase-scoped artifacts [REQ-REQUEST_EVIDENCE_ENVELOPE]", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "adversarial-inquiry-provenance-"));
    const paths = await persistWorkingArtifacts({
      repositoryRoot: root,
      requestToken: TOKENS.req,
      phase: "verification",
      runId: "run-verification-test",
      command: "tied_adversarial_inquiry_run",
      report: {
        schemaVersion: "adversarial-inquiry-report.v1" as const,
        projectId: "project-1",
        scope: ["obligation-1"],
        graph: { projectId: "project-1", nodes: [], edges: [] },
        findings: [],
        proofBoundaries: ["semantic_fidelity" as const],
        readOnly: true as const,
        canonicalMutation: false as const,
      },
      ledger: { findings: [], duplicateLinks: [] },
      gate: evaluateScopedGate({
        policy: "advisory",
        scope: ["obligation-1"],
        verdict: "PASS",
        eligibility: eligible(),
      }),
      provenance: { observations: [{ id: "test-1" }] },
    });
    const provenanceDoc = JSON.parse(fs.readFileSync(paths.evidenceProvenance, "utf8")) as {
      provenance: Record<string, string>;
    };
    assert.equal(provenanceDoc.provenance.request_token, TOKENS.req);
    assert.equal(provenanceDoc.provenance.phase, "verification");
    assert.equal(provenanceDoc.provenance.run_id, "run-verification-test");
    assert.equal(provenanceDoc.provenance.command, "tied_adversarial_inquiry_run");
    assert.ok(provenanceDoc.provenance.tool_version);
  });

  it("isolates phase-scoped artifact directories for the same request token [Slice P]", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "adversarial-inquiry-phase-"));
    const baseInput = {
      repositoryRoot: root,
      requestToken: TOKENS.req,
      report: {
        schemaVersion: "adversarial-inquiry-report.v1" as const,
        projectId: "project-1",
        scope: ["obligation-1"],
        graph: { projectId: "project-1", nodes: [], edges: [] },
        findings: [],
        proofBoundaries: ["semantic_fidelity" as const],
        readOnly: true as const,
        canonicalMutation: false as const,
      },
      ledger: { findings: [], duplicateLinks: [] } as FindingLedger,
      provenance: { schemaVersion: "adversarial-inquiry-provenance.v1", phase: "seed" },
    };

    const preImpl = await persistWorkingArtifacts({
      ...baseInput,
      phase: "pre_implementation",
      gate: evaluateScopedGate({
        policy: "advisory",
        scope: ["obligation-1"],
        verdict: "UNRESOLVED",
        eligibility: eligible(),
      }),
    });
    const verification = await persistWorkingArtifacts({
      ...baseInput,
      phase: "verification",
      gate: evaluateScopedGate({
        policy: "advisory",
        scope: ["obligation-1"],
        verdict: "PASS",
        eligibility: eligible(),
      }),
    });
    const closeOut = await persistWorkingArtifacts({
      ...baseInput,
      phase: "close_out",
      gate: evaluateScopedGate({
        policy: "advisory",
        scope: ["obligation-1"],
        verdict: "PASS",
        eligibility: eligible(),
      }),
    });

    assert.notEqual(preImpl.directory, verification.directory);
    assert.notEqual(verification.directory, closeOut.directory);
    assert.equal(
      preImpl.directory,
      path.join(root, "tied-bundle", "working", TOKENS.req, "adversarial-inquiry", "phase-pre_implementation"),
    );
    assert.equal(
      verification.directory,
      path.join(root, "tied-bundle", "working", TOKENS.req, "adversarial-inquiry", "phase-verification"),
    );
    assert.equal(
      closeOut.directory,
      path.join(root, "tied-bundle", "working", TOKENS.req, "adversarial-inquiry", "phase-close_out"),
    );

    const preGate = fs.readFileSync(preImpl.gateResult, "utf8");
    const verificationGate = fs.readFileSync(verification.gateResult, "utf8");
    assert.notEqual(preGate, verificationGate);
    assert.match(preGate, /UNRESOLVED/);
    assert.match(verificationGate, /PASS/);
    assert.equal(fs.readFileSync(preImpl.gateResult, "utf8"), preGate);

    const rootGate = path.join(root, "tied-bundle", "working", TOKENS.req, "adversarial-inquiry", "gate-result.json");
    assert.equal(fs.existsSync(rootGate), false, "phase-scoped persistence must not write root projections [REQ-TIED_ADVERSARIAL_INQUIRY]");
  });

  it("isolates same-phase runs under phase-{phase}/run-{run_id}/ [Slice Q]", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "adversarial-inquiry-run-"));
    const baseInput = {
      repositoryRoot: root,
      requestToken: TOKENS.req,
      phase: "verification" as const,
      report: {
        schemaVersion: "adversarial-inquiry-report.v1" as const,
        projectId: "project-1",
        scope: ["obligation-1"],
        graph: { projectId: "project-1", nodes: [], edges: [] },
        findings: [],
        proofBoundaries: ["semantic_fidelity" as const],
        readOnly: true as const,
        canonicalMutation: false as const,
      },
      ledger: { findings: [], duplicateLinks: [] } as FindingLedger,
      provenance: { schemaVersion: "adversarial-inquiry-provenance.v1" },
    };
    const gatePass = evaluateScopedGate({
      policy: "advisory",
      scope: ["obligation-1"],
      verdict: "PASS",
      eligibility: eligible(),
    });
    const gateUnresolved = evaluateScopedGate({
      policy: "advisory",
      scope: ["obligation-1"],
      verdict: "UNRESOLVED",
      eligibility: eligible(),
    });
    const runA = await persistWorkingArtifacts({
      ...baseInput,
      runId: "sliceQ-run-a",
      gate: gateUnresolved,
    });
    const runB = await persistWorkingArtifacts({
      ...baseInput,
      runId: "sliceQ-run-b",
      gate: gatePass,
    });
    assert.notEqual(runA.directory, runB.directory);
    assert.match(runA.directory, /phase-verification\/run-sliceQ-run-a$/);
    assert.match(runB.directory, /phase-verification\/run-sliceQ-run-b$/);
    assert.match(fs.readFileSync(runA.gateResult, "utf8"), /UNRESOLVED/);
    assert.match(fs.readFileSync(runB.gateResult, "utf8"), /PASS/);
  });

  it("rejects unsafe run_id segments [Slice Q]", () => {
    assert.throws(() => sanitizeRunIdSegment("../evil"), /unsafe run_id/);
    assert.throws(() => sanitizeRunIdSegment("a/b"), /unsafe run_id/);
  });

  it("keeps phase-only path when run_id omitted [Slice Q regression]", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "adversarial-inquiry-phase-only-"));
    const paths = resolveArtifactPaths({
      repositoryRoot: root,
      requestToken: TOKENS.req,
      phase: "verification",
    });
    assert.equal(
      paths.directory,
      path.join(root, "tied-bundle", "working", TOKENS.req, "adversarial-inquiry", "phase-verification"),
    );
  });
});

// [REQ-TIED_ADVERSARIAL_INQUIRY] [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION] SC-APPEND-D3: disposition lines must not break a later inquiry append.
describe("appendLedger disposition round-trip [REQ-TIED_ADVERSARIAL_INQUIRY]", () => {
  function gateInput() {
    return evaluateScopedGate({
      policy: "advisory",
      scope: ["obligation-1"],
      verdict: "PASS",
      eligibility: eligible(),
    });
  }

  function baseReport() {
    return {
      schemaVersion: "adversarial-inquiry-report.v1" as const,
      projectId: "project-1",
      scope: ["obligation-1"],
      graph: { projectId: "project-1", nodes: [], edges: [] },
      findings: [],
      proofBoundaries: ["semantic_fidelity" as const],
      readOnly: true as const,
      canonicalMutation: false as const,
    };
  }

  it("T-APPEND-D1/D3: second persistWorkingArtifacts succeeds after disposition line", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "ledger-disposition-"));
    const ledger: FindingLedger = { findings: [], duplicateLinks: [] };
    appendFinding(ledger, {
      obligationId: "obligation-1",
      blockRevision: "block-rev-1",
      dimension: "semantic_fidelity",
      message: "first-finding",
      evidenceRefs: ["ev-1"],
      proofBoundary: "semantic_fidelity",
    });
    const firstFindingId = ledger.findings[0]!.id;

    const paths = await persistWorkingArtifacts({
      repositoryRoot: root,
      requestToken: TOKENS.req,
      phase: "verification",
      report: baseReport(),
      ledger,
      gate: gateInput(),
      provenance: { observations: [] },
    });

    const dispositionLine = JSON.stringify({
      schemaVersion: "adversarial-inquiry-finding.v1",
      kind: "disposition",
      target_finding_id: firstFindingId,
      to_lifecycle: "accepted",
      run_id: "run-1",
      scope_hash: "scope-1",
      disposed_at: "2026-11-28T00:00:00.000Z",
      disposed_by: "tied_adversarial_inquiry_finding_disposition_apply",
      ledger_hash_before: "abc",
    });
    fs.appendFileSync(paths.findingLedger, `${dispositionLine}\n`, "utf8");
    const afterDisposition = fs.readFileSync(paths.findingLedger, "utf8");

    const ledger2: FindingLedger = { findings: [], duplicateLinks: [] };
    appendFinding(ledger2, {
      obligationId: "obligation-1",
      blockRevision: "block-rev-2",
      dimension: "semantic_fidelity",
      message: "second-finding",
      evidenceRefs: ["ev-2"],
      proofBoundary: "semantic_fidelity",
    });

    await persistWorkingArtifacts({
      repositoryRoot: root,
      requestToken: TOKENS.req,
      phase: "verification",
      report: baseReport(),
      ledger: ledger2,
      gate: gateInput(),
      provenance: { observations: [] },
    });

    const finalText = fs.readFileSync(paths.findingLedger, "utf8");
    assert.ok(finalText.includes(dispositionLine), "disposition line bytes preserved");
    assert.ok(finalText.includes(ledger2.findings[0]!.id), "new finding appended");
    assert.equal(finalText.split("\n").filter(Boolean).length, 3);
    assert.ok(finalText.includes(afterDisposition.split("\n")[1]!));
  });

  it("T-APPEND-D2: rejects unknown ledger line kind", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "ledger-unknown-kind-"));
    const ledger: FindingLedger = { findings: [], duplicateLinks: [] };
    appendFinding(ledger, {
      obligationId: "obligation-1",
      blockRevision: "block-rev-1",
      dimension: "semantic_fidelity",
      message: "only-finding",
      evidenceRefs: [],
      proofBoundary: "semantic_fidelity",
    });
    const paths = await persistWorkingArtifacts({
      repositoryRoot: root,
      requestToken: TOKENS.req,
      phase: "verification",
      report: baseReport(),
      ledger,
      gate: gateInput(),
      provenance: {},
    });
    fs.appendFileSync(
      paths.findingLedger,
      `${JSON.stringify({ schemaVersion: "adversarial-inquiry-finding.v1", kind: "future_kind" })}\n`,
      "utf8",
    );

    await assert.rejects(
      () => persistWorkingArtifacts({
        repositoryRoot: root,
        requestToken: TOKENS.req,
        phase: "verification",
        report: baseReport(),
        ledger: { findings: [], duplicateLinks: [] },
        gate: gateInput(),
        provenance: {},
      }),
      /unknown_ledger_line_kind:future_kind/,
    );
  });
});
