import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildObligationGraph,
  classifyFidelity,
  normalizeFidelityEvidence,
  runAdversarialInquiry,
  projectReadOnlyReport,
  resolveBlockIdentity,
  resolveCriterionIdentity,
} from "./core.js";
import type {
  EvidenceObservation,
  FidelityStatement,
  ObligationGraphInput,
} from "./types.js";

const TOKENS = {
  req: "REQ-TIED_ADVERSARIAL_INQUIRY",
  arch: "ARCH-TIED_ADVERSARIAL_INQUIRY",
  impl: "IMPL-TIED_ADVERSARIAL_INQUIRY",
};

describe("ADVERSARIAL INQUIRY identity resolution REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("keeps criterion identity stable across display text changes", () => {
    const first = resolveCriterionIdentity({
      requirementToken: TOKENS.req,
      criterionId: "criterion-1",
      text: "A block has reliable evidence.",
      sourceRevision: "rev-a",
    });
    const changedDisplayText = resolveCriterionIdentity({
      requirementToken: TOKENS.req,
      criterionId: "criterion-1",
      text: "A block has reliable and complete evidence.",
      sourceRevision: "rev-b",
    });

    assert.equal(first.id, changedDisplayText.id);
    assert.equal(changedDisplayText.sourceRevision, "rev-b");
    assert.equal(first.derivation, "explicit");
  });

  it("normalizes block formatting while changing revision for semantic edits", () => {
    const first = resolveBlockIdentity({
      implementationToken: TOKENS.impl,
      blockName: "BUILD_GRAPH",
      semanticContent: "  Link criteria to blocks.\r\n",
      sourceRevision: "rev-a",
    });
    const formatted = resolveBlockIdentity({
      implementationToken: TOKENS.impl,
      blockName: " BUILD_GRAPH ",
      semanticContent: "Link criteria to blocks.\n",
      sourceRevision: "rev-b",
    });
    const semanticEdit = resolveBlockIdentity({
      implementationToken: TOKENS.impl,
      blockName: "BUILD_GRAPH",
      semanticContent: "Link criteria to blocks and bindings.",
      sourceRevision: "rev-c",
    });

    assert.equal(first.id, formatted.id);
    assert.equal(first.revision, formatted.revision);
    assert.notEqual(first.revision, semanticEdit.revision);
    assert.equal(first.sourceRevision, "rev-a");
    assert.equal(semanticEdit.sourceRevision, "rev-c");
  });
});

function graphInput(): ObligationGraphInput {
  const criterion = resolveCriterionIdentity({
    requirementToken: TOKENS.req,
    criterionId: "criterion-1",
    text: "Map every criterion.",
    sourceRevision: "rev-a",
  });
  const block = resolveBlockIdentity({
    implementationToken: TOKENS.impl,
    blockName: "BUILD_GRAPH",
    semanticContent: "Link criteria to blocks.",
    sourceRevision: "rev-a",
  });
  return {
    projectId: "fixture-project",
    criteria: [{ identity: criterion, architectureConstraintIds: ["constraint-1"] }],
    architectureConstraints: [{ id: "constraint-1", implementationBlockIds: [block.id] }],
    implementationBlocks: [{ identity: block }],
    evidenceLoci: [
      {
        id: "test-1",
        blockId: block.id,
        kind: "test",
        location: "fixture.test.ts:10",
        sourceRevision: "rev-a",
      },
      {
        id: "code-1",
        blockId: block.id,
        kind: "production",
        location: "fixture.ts:10",
        sourceRevision: "rev-a",
      },
    ],
    bindings: [{ id: "binding-1", blockId: block.id }],
    adversarialCases: [{ id: "case-1", blockId: block.id }],
  };
}

describe("BUILD_OBLIGATION_GRAPH REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("builds stable criterion-to-evidence edges", () => {
    const result = buildObligationGraph(graphInput());

    assert.deepEqual(result.diagnostics, []);
    assert.equal(result.graph?.projectId, "fixture-project");
    assert.deepEqual(
      result.graph?.edges.map((edge) => edge.kind),
      ["criterion_constraint", "constraint_block", "block_evidence", "block_evidence", "block_binding", "block_case"],
    );
  });

  it("reports stale, duplicate, and unresolved references without throwing", () => {
    const input = graphInput();
    input.architectureConstraints[0]!.implementationBlockIds = ["missing-block", "missing-block"];
    input.evidenceLoci[0]!.sourceRevision = "old-revision";

    const result = buildObligationGraph(input);
    const codes = result.diagnostics.map((diagnostic) => diagnostic.code);

    assert.ok(codes.includes("UNRESOLVED_REFERENCE"));
    assert.ok(codes.includes("DUPLICATE_REFERENCE"));
    assert.ok(codes.includes("STALE_REVISION"));
    assert.equal(result.graph, undefined);
  });

  it("does not retain mutable source object references in the projection", () => {
    const input = graphInput();
    const result = buildObligationGraph(input);
    input.criteria[0]!.identity.id = "mutated";

    assert.equal(result.graph?.nodes.some((node) => node.id === "mutated"), false);
  });
});

const statements: FidelityStatement[] = [
  { id: "step-1", kind: "behavior", value: "accept input", order: 1 },
  { id: "step-2", kind: "effect", value: "return normalized output", order: 2 },
];

function evidence(
  direction: EvidenceObservation["direction"],
  values = statements,
): EvidenceObservation[] {
  return values.map((statement) => ({
    id: `${direction}-${statement.id}`,
    direction,
    statementId: statement.id,
    kind: statement.kind,
    value: statement.value,
    order: statement.order,
    reliable: true,
    source: { location: `${direction}.ts:${statement.order}` },
    provenance: `${direction}-fixture`,
    blockRevision: "block-rev-1",
  }));
}

describe("CLASSIFY_FIDELITY REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("returns PASS only when both evidence directions are reliable and complete", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: evidence("test"),
      productionEvidence: evidence("production"),
    });

    const result = classifyFidelity(normalized);

    assert.equal(result.verdict, "PASS");
    assert.deepEqual(result.findings, []);
  });

  it("T-META-01: non_behavioral observation skips completeness for statement id", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: [{ id: "S-01", kind: "behavior", value: "meta helper", order: 1 }],
      testEvidence: [
        {
          id: "meta-1",
          direction: "test",
          statementId: "S-01",
          kind: "behavior",
          value: "Assert.True(metaOk);",
          order: 1,
          reliable: true,
          source: { location: "test.cs:1" },
          provenance: "test-fixture",
          blockRevision: "block-rev-1",
          evidenceClass: "non_behavioral",
        },
      ],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.equal(result.findings.some((f) => f.kind === "completeness"), false);
  });

  it("T-META-02: behavioral observation still emits completeness when spec missing", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: [{ id: "S-01", kind: "behavior", value: "expected", order: 1 }],
      testEvidence: [],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.ok(result.findings.some((f) => f.kind === "completeness" && f.statementId === "S-01"));
  });

  it("does not turn loci into PASS when behavior is missing", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: evidence("test", [statements[0]!]),
      productionEvidence: evidence("production"),
    });

    const result = classifyFidelity(normalized);

    assert.equal(result.verdict, "RELIABLE_INCOMPLETE");
    assert.ok(result.findings.some((finding) => finding.kind === "completeness"));
  });

  it("reports false, reordered, and unrepresented behavior as unreliable", () => {
    const falseAndReordered: EvidenceObservation[] = [
      {
        ...evidence("test")[1]!,
        order: 1,
        value: "unexpected side effect",
      },
      {
        ...evidence("test")[0]!,
        order: 2,
      },
      {
        id: "test-extra",
        direction: "test",
        statementId: "extra",
        kind: "behavior",
        value: "unrepresented behavior",
        order: 3,
        reliable: true,
        source: { location: "test.ts:30" },
        provenance: "test-fixture",
        blockRevision: "block-rev-1",
      },
    ];
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: falseAndReordered,
      productionEvidence: evidence("production"),
    });

    const result = classifyFidelity(normalized);

    assert.equal(result.verdict, "UNRELIABLE");
    assert.ok(result.findings.some((finding) => finding.kind === "reliability"));
    assert.ok(result.findings.some((finding) => finding.direction === "A"));
  });

  it("returns UNRESOLVED when adapter evidence is unsupported", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: [
        {
          ...evidence("test")[0]!,
          unresolvedReason: "unsupported_adapter",
        },
      ],
      productionEvidence: evidence("production"),
    });

    assert.equal(classifyFidelity(normalized).verdict, "UNRESOLVED");
  });

  // [REQ-TIED_ADVERSARIAL_INQUIRY] mode-b-fidelity-spec-join (fb-mx0jr2s0-7jzzoy): id join after tagged pseudo-code parse.
  it("K1 joins S-nn spec id to adapter evidence without orphan statement-N gap", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: "Reject payload when schema version is not supported. // S-05",
      testEvidence: [
        {
          id: "test-s05-throws",
          direction: "test",
          statementId: "S-05",
          kind: "behavior",
          value: "Throws<FormatException>",
          order: 5,
          reliable: true,
          source: { location: "PayloadParserTests.cs:120" },
          provenance: "csharp-adapter",
          blockRevision: "block-rev-1",
        },
        {
          id: "test-s05-assert",
          direction: "test",
          statementId: "S-05",
          kind: "behavior",
          value: "Assert.True(condition)",
          order: 5,
          reliable: true,
          source: { location: "PayloadParserTests.cs:121" },
          provenance: "csharp-adapter",
          blockRevision: "block-rev-1",
        },
      ],
      productionEvidence: [
        {
          id: "prod-s05",
          direction: "production",
          statementId: "S-05",
          kind: "behavior",
          value: "return parsed",
          order: 5,
          reliable: true,
          source: { location: "PayloadParser.cs:80" },
          provenance: "fixture",
          blockRevision: "block-rev-1",
        },
      ],
    });

    const result = classifyFidelity(normalized);

    assert.equal(result.verdict, "UNRELIABLE");
    assert.equal(
      result.findings.some((finding) => finding.statementId === "statement-1"),
      false,
      "tagged pseudo-code must not emit orphan statement-1",
    );
    assert.equal(
      result.findings.some(
        (finding) =>
          finding.kind === "reliability"
          && finding.statementId === "S-05"
          && finding.message.includes("not represented in the specification"),
      ),
      false,
      "S-05 evidence must join parsed specification id",
    );
    assert.ok(
      result.findings.some(
        (finding) =>
          finding.kind === "reliability"
          && finding.statementId === "S-05"
          && finding.message.includes("does not match"),
      ),
      "strict value equality may still report mismatch after id join",
    );
  });

  // [REQ-TIED_ADVERSARIAL_INQUIRY] mode-b-fidelity-spec-join P1 (fb-mx2h1asq-p4d5kx): mixed tagged sidecar.
  it("K4 mixed tagged sidecar emits no completeness for statement-1..statement-6", () => {
    const untagged = [
      "Parse header",
      "Validate checksum",
      "Reject empty payload",
      "Normalize encoding",
      "Apply schema",
      "Return result",
    ];
    const tagged = Array.from({ length: 12 }, (_, index) => {
      const id = `S-${String(index + 1).padStart(2, "0")}`;
      return `Behavior for ${id} // ${id}`;
    });
    const specification = [...untagged, ...tagged].join("\n");
    const testEvidence = tagged.flatMap((line, index) => {
      const id = `S-${String(index + 1).padStart(2, "0")}`;
      return [
        {
          id: `test-${id}`,
          direction: "test" as const,
          statementId: id,
          kind: "behavior" as const,
          value: line,
          order: index + 1,
          reliable: true,
          source: { location: `Tests.cs:${index + 1}` },
          provenance: "csharp-adapter",
          blockRevision: "block-rev-1",
          evidenceBinding: "statement_tag" as const,
        },
      ];
    });

    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification,
      testEvidence,
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized);

    const orphanStatementCompleteness = result.findings.filter(
      (finding) =>
        finding.kind === "completeness"
        && /^statement-[1-6]$/u.test(finding.statementId ?? ""),
    );
    assert.equal(
      orphanStatementCompleteness.length,
      0,
      "tagged sidecar mode must not require evidence for legacy statement-1..6 rows",
    );
  });

  // [REQ-TIED_AI_MODE_B_TEST_ONLY_COMPLETENESS] B1: skip direction B when test_only.
  it("B1 emits no direction-B completeness under test_only with empty production evidence", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: evidence("test"),
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.equal(
      result.findings.some((finding) => finding.direction === "B"),
      false,
    );
  });

  // [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] K1: kind-class match; no value reliability on tag-bound A.
  it("K1 emits no direction-A reliability when tag-bound kind matches despite value mismatch", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: [
        {
          ...evidence("test")[0]!,
          value: "different",
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: evidence("production"),
    });
    const mismatch = classifyFidelity(normalized).findings.find(
      (finding) =>
        finding.kind === "reliability"
        && finding.direction === "A"
        && finding.statementId === "step-1"
        && finding.message.includes("does not match"),
    );
    assert.equal(mismatch, undefined);
  });

  // [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] K2: tag-bound kind mismatch → informational (Option C).
  it("K2 uses informational tag_bound_semantic for tag-bound direction-A kind mismatch", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: evidence("test").map((obs) =>
        obs.statementId === "step-1"
          ? { ...obs, kind: "failure", evidenceBinding: "statement_tag" as const }
          : obs,
      ),
      productionEvidence: evidence("production"),
    });
    const result = classifyFidelity(normalized);
    const informational = result.findings.find(
      (finding) =>
        finding.kind === "informational"
        && finding.statementId === "step-1",
    );
    assert.equal(informational?.proofBoundary, "tag_bound_semantic");
    assert.equal(
      result.findings.some((finding) => finding.kind === "reliability" && finding.statementId === "step-1"),
      false,
    );
    assert.equal(result.verdict, "PASS");
  });

  it("K2-prime informational when failure spec and behavior assert references rejection", () => {
    const failureSpec: FidelityStatement[] = [
      { id: "S-06", kind: "failure", value: "reject bad id", order: 6 },
    ];
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: failureSpec,
      testEvidence: [
        {
          id: "test-s06",
          direction: "test",
          statementId: "S-06",
          kind: "behavior",
          value: 'Assert.Equal("bad", ex.Message);',
          order: 6,
          reliable: true,
          source: { location: "test.cs:10" },
          provenance: "test-fixture",
          blockRevision: "block-rev-1",
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.ok(result.findings.some((f) => f.kind === "informational" && f.statementId === "S-06"));
    assert.equal(result.verdict, "PASS");
  });

  it("K5 reliability when failure spec gets success-path behavior assert", () => {
    const failureSpec: FidelityStatement[] = [
      { id: "S-01", kind: "failure", value: "reject", order: 1 },
    ];
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: failureSpec,
      testEvidence: [
        {
          id: "test-s01",
          direction: "test",
          statementId: "S-01",
          kind: "behavior",
          value: "Assert.True(parsedOk);",
          order: 1,
          reliable: true,
          source: { location: "test.cs:1" },
          provenance: "test-fixture",
          blockRevision: "block-rev-1",
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.ok(
      result.findings.some(
        (f) => f.kind === "reliability" && f.statementId === "S-01" && f.proofBoundary === "tag_bound_semantic",
      ),
    );
    assert.equal(result.verdict, "UNRELIABLE");
  });

  it("K6 informational when behavior spec gets throws-style failure assert (v1)", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: [statements[0]!],
      testEvidence: [
        {
          ...evidence("test")[0]!,
          kind: "failure",
          value: "Assert.Throws<PayloadException>(() => Parse());",
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.ok(
      result.findings.some(
        (f) => f.kind === "informational" && f.statementId === "step-1",
      ),
    );
    assert.equal(result.verdict, "PASS");
  });

  it("K7-double-prime no reliability contradiction when spec outcome is any", () => {
    const anySpec: FidelityStatement[] = [
      { id: "S-21", kind: "behavior", value: "no write", order: 21, outcome: "any" },
    ];
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: anySpec,
      testEvidence: [
        {
          id: "test-s21",
          direction: "test",
          statementId: "S-21",
          kind: "failure",
          value: "Assert.Throws<PayloadException>(() => Parse());",
          polarity: "reject",
          order: 21,
          reliable: true,
          source: { location: "test.cs:21" },
          provenance: "test-fixture",
          blockRevision: "block-rev-1",
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.ok(result.findings.some((f) => f.kind === "informational" && f.statementId === "S-21"));
    assert.equal(result.verdict, "PASS");
  });

  it("K7-prime reliability when accept spec gets throws observation via outcome polarity", () => {
    const acceptSpec: FidelityStatement[] = [
      { id: "S-20", kind: "behavior", value: "accept valid payload", order: 20, outcome: "accept" },
    ];
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: acceptSpec,
      testEvidence: [
        {
          id: "test-s20",
          direction: "test",
          statementId: "S-20",
          kind: "failure",
          value: "Assert.Throws<PayloadException>(() => Parse());",
          polarity: "reject",
          order: 20,
          reliable: true,
          source: { location: "test.cs:20" },
          provenance: "test-fixture",
          blockRevision: "block-rev-1",
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.ok(
      result.findings.some(
        (f) => f.kind === "reliability" && f.statementId === "S-20" && f.proofBoundary === "tag_bound_semantic",
      ),
    );
    assert.equal(result.verdict, "UNRELIABLE");
  });

  it("K7 informational when failure spec and Assert.Equal includes rejection-support", () => {
    const failureSpec: FidelityStatement[] = [
      { id: "S-06", kind: "failure", value: "reject", order: 6 },
    ];
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: failureSpec,
      testEvidence: [
        {
          id: "test-s06",
          direction: "test",
          statementId: "S-06",
          kind: "behavior",
          value: "Assert.Equal(expected, ex.Message);",
          order: 6,
          reliable: true,
          source: { location: "test.cs:6" },
          provenance: "test-fixture",
          blockRevision: "block-rev-1",
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.equal(result.findings.some((f) => f.kind === "reliability"), false);
    assert.ok(result.findings.some((f) => f.kind === "informational" && f.statementId === "S-06"));
    assert.equal(result.verdict, "PASS");
  });

  // [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] K3: untagged strict value compare (regression).
  it("K3 uses semantic_fidelity for untagged direction-A value mismatch", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: [
        {
          ...evidence("test")[0]!,
          value: "different",
        },
      ],
      productionEvidence: evidence("production"),
    });
    const mismatch = classifyFidelity(normalized).findings.find(
      (finding) =>
        finding.kind === "reliability"
        && finding.statementId === "step-1"
        && finding.message.includes("does not match"),
    );
    assert.equal(mismatch?.proofBoundary, "semantic_fidelity");
  });

  // [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] K4: skip order mismatch on tag-bound kind match.
  it("K4 emits no order reliability for tag-bound direction A when kind matches", () => {
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: statements,
      testEvidence: [
        {
          ...evidence("test")[0]!,
          order: 99,
          evidenceBinding: "statement_tag",
        },
      ],
      productionEvidence: evidence("production"),
    });
    const orderFinding = classifyFidelity(normalized).findings.find(
      (finding) =>
        finding.kind === "reliability"
        && finding.direction === "A"
        && finding.statementId === "step-1"
        && finding.message.includes("order differs"),
    );
    assert.equal(orderFinding, undefined);
  });
});

describe("PROJECT_READ_ONLY_REPORT REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("projects stable references and explicit proof boundaries without canonical mutation", () => {
    const report = projectReadOnlyReport({
      projectId: "fixture-project",
      scope: ["block-1"],
      graph: { projectId: "fixture-project", nodes: [{ id: "block-1", kind: "block" }], edges: [] },
      findings: [
        {
          id: "finding-2",
          kind: "reliability",
          direction: "A",
          message: "second",
          proofBoundary: "semantic_fidelity",
        },
        {
          id: "finding-1",
          kind: "completeness",
          direction: "B",
          message: "first",
          proofBoundary: "semantic_fidelity",
        },
      ],
    });

    assert.deepEqual(report.findings.map((finding) => finding.id), ["finding-1", "finding-2"]);
    assert.equal(report.readOnly, true);
    assert.equal(report.canonicalMutation, false);
    assert.deepEqual(report.proofBoundaries, ["semantic_fidelity"]);
  });
});

describe("RUN_ADVERSARIAL_INQUIRY REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("composes graph and fidelity stages into a read-only result", () => {
    const input = graphInput();
    const blockId = input.implementationBlocks[0]!.identity.id;
    const result = runAdversarialInquiry({
      graph: input,
      fidelity: {
        blockRevision: input.implementationBlocks[0]!.identity.revision,
        specification: [{ id: "step-1", kind: "behavior", value: "accept input", order: 1 }],
        testEvidence: [{
          id: "test-step-1",
          direction: "test",
          statementId: "step-1",
          kind: "behavior",
          value: "accept input",
          order: 1,
          reliable: true,
          source: { location: "test.ts:1" },
          provenance: "fixture",
          blockRevision: input.implementationBlocks[0]!.identity.revision,
        }],
        productionEvidence: [{
          id: "production-step-1",
          direction: "production",
          statementId: "step-1",
          kind: "behavior",
          value: "accept input",
          order: 1,
          reliable: true,
          source: { location: "production.ts:1" },
          provenance: "fixture",
          blockRevision: input.implementationBlocks[0]!.identity.revision,
        }],
      },
      scope: [blockId],
    });

    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.report.readOnly, true);
      assert.equal(result.verdict, "PASS");
      assert.deepEqual(result.status, { [blockId]: "PASS" });
    }
  });

  it("reports MALFORMED_REFERENCE instead of throwing on non-string graph refs", () => {
    const blockId = `${TOKENS.impl}#BUILD_GRAPH#block`;
    const graph = buildObligationGraph({
      projectId: "p1",
      criteria: [{
        identity: resolveCriterionIdentity({
          requirementToken: TOKENS.req,
          criterionId: "criterion-1",
          text: "Behavior holds.",
          sourceRevision: "rev-1",
        }),
        architectureConstraintIds: [undefined as unknown as string],
      }],
      architectureConstraints: [{ id: "c1", implementationBlockIds: [blockId] }],
      implementationBlocks: [{
        identity: resolveBlockIdentity({
          implementationToken: TOKENS.impl,
          blockName: "BUILD_GRAPH",
          semanticContent: "link",
          sourceRevision: "rev-1",
        }),
      }],
      evidenceLoci: [],
    });
    assert.ok(graph.diagnostics.some((d) => d.code === "MALFORMED_REFERENCE"));
  });
});
