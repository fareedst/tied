import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  detectPowershellTestClassifier,
  linesInsideFunctionBodies,
  parsePowershellTestEvidence,
} from "./powershell-evidence-adapter.js";
import { classifyFidelity, normalizeFidelityEvidence } from "./core.js";

const harnessFixture = `function Test-Refusal([string]$Id) {
    $ok = ($r.Exit -eq $WantExit)
}
Test-Refusal 'F01' 'title' $good @('-PreviewOnly') 1 'Fetch payloads disabled' # S-01
Test-Refusal 'F02' 'title2' $good @('-PreviewOnly') 1 'msg'
Write-CaseResult 'N01' 'ok' (($r.Exit -eq 0) -and ($written -eq 0)) "detail" # S-20
Write-CaseResult 'N03' 'fail' (($r.Exit -eq 2) -and ($written -eq 0)) "detail"
`;

describe("PARSE_POWERSHELL_TEST_EVIDENCE REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("H1 emits Test-Refusal failure observations at call sites only", () => {
    const result = parsePowershellTestEvidence({
      source: harnessFixture,
      sourceRevision: "rev-1",
      testCaseId: "tests/test.ps1",
    });
    const refusals = result.observations.filter((o) => o.value.includes("Test-Refusal"));
    assert.equal(refusals.length, 2);
    assert.equal(refusals[0]?.kind, "failure");
    assert.equal(refusals[0]?.provenance, "powershell-harness");
    assert.equal(refusals[0]?.polarity, "reject");
  });

  it("H2 binds # S-nn on Test-Refusal call line", () => {
    const result = parsePowershellTestEvidence({
      source: harnessFixture,
      sourceRevision: "rev-1",
    });
    const tagged = result.observations.find((o) => o.statementId === "S-01");
    assert.ok(tagged);
    assert.match(tagged!.id, /@S-01$/u);
  });

  it("H3 does not emit observations from Test-Refusal function body", () => {
    const lines = harnessFixture.split("\n");
    const inside = linesInsideFunctionBodies(lines);
    assert.equal(inside[1], true);
    const bodyObs = parsePowershellTestEvidence({
      source: "function Test-Refusal { $ok = ($r.Exit -eq 1) }",
      sourceRevision: "rev",
    });
    assert.equal(bodyObs.observations.length, 0);
  });

  it("H4 classifies Write-CaseResult exit 0 as behavior", () => {
    const result = parsePowershellTestEvidence({
      source: harnessFixture,
      sourceRevision: "rev-1",
    });
    const n01 = result.observations.find((o) => o.value.includes("N01"));
    assert.equal(n01?.kind, "behavior");
  });

  it("H5 classifies Write-CaseResult exit 2 as failure", () => {
    const result = parsePowershellTestEvidence({
      source: harnessFixture,
      sourceRevision: "rev-1",
    });
    const n03 = result.observations.find((o) => o.value.includes("N03"));
    assert.equal(n03?.kind, "failure");
  });

  it("P1 parses Pester Should -Throw as failure", () => {
    const source = [
      "Import-Module Pester",
      "Describe 'x' {",
      "  It 'throws' { { Throw 'err' } | Should -Throw 'err' }",
      "}",
    ].join("\n");
    const result = parsePowershellTestEvidence({ source, sourceRevision: "r" });
    assert.equal(result.framework, "pester");
    assert.ok(result.observations.some((o) => o.kind === "failure" && /Should/.test(o.value)));
  });

  it("P3 reports unsupported Should -Invoke", () => {
    const source = "Import-Module Pester\nMock X { }\nShould -Invoke Command";
    const result = parsePowershellTestEvidence({ source, sourceRevision: "r" });
    assert.ok(result.diagnostics.some((d) => d.code === "unsupported_adapter"));
  });

  it("detectPowershellTestClassifier accepts .ps1 only", () => {
    assert.equal(detectPowershellTestClassifier("tests/a.ps1"), true);
    assert.equal(detectPowershellTestClassifier("tests/a.psm1"), false);
  });

  // REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH consumer PS-T1..PS-T4
  it("PS-T1 sets evidenceBinding statement_tag on tagged Test-Refusal call", () => {
    const result = parsePowershellTestEvidence({
      source: harnessFixture,
      sourceRevision: "rev-1",
    });
    const tagged = result.observations.find((o) => o.statementId === "S-01");
    assert.ok(tagged);
    assert.equal(tagged!.evidenceBinding, "statement_tag");
  });

  it("PS-T2 leaves untagged Test-Refusal without evidenceBinding", () => {
    const result = parsePowershellTestEvidence({
      source: harnessFixture,
      sourceRevision: "rev-1",
    });
    const untagged = result.observations.find((o) => o.value.includes("F02"));
    assert.ok(untagged);
    assert.equal(untagged!.evidenceBinding, undefined);
  });

  it("PS-T3 uses spec order from S-nn id", () => {
    const source = "Test-Refusal 'F05' 't' $good @() 1 'msg' # S-05";
    const result = parsePowershellTestEvidence({ source, sourceRevision: "rev" });
    const obs = result.observations.find((o) => o.statementId === "S-05");
    assert.ok(obs);
    assert.equal(obs!.order, 5);
  });

  it("PS-T4 avoids strict semantic_fidelity when tag-bound with value mismatch", () => {
    const parsed = parsePowershellTestEvidence({
      source: "Test-Refusal 'F01' 't' $good @() 1 'msg' # S-01",
      sourceRevision: "block-rev-1",
      blockRevision: "block-rev-1",
    });
    const obs = parsed.observations.find((o) => o.statementId === "S-01");
    assert.ok(obs?.evidenceBinding === "statement_tag");
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: [
        {
          id: "S-01",
          kind: "behavior",
          value: "spec prose differs",
          order: 1,
          source: { location: "spec:1", line: 1, column: 1 },
        },
      ],
      testEvidence: [obs!],
      productionEvidence: [],
    });
    const strict = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" }).findings.find(
      (f) =>
        f.kind === "reliability"
        && f.proofBoundary === "semantic_fidelity"
        && f.statementId === "S-01",
    );
    assert.equal(strict, undefined);
  });
});