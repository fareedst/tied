import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  detectCsharpTestClassifier,
  parseCsharpTestEvidence,
  preflightCsharpAssertions,
} from "./csharp-evidence-adapter.js";

describe("PARSE_CSHARP_TEST_EVIDENCE REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  // [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: normalize supported xUnit assertions with csharp-xunit provenance.
  it("X1 normalizes Assert.Equal and Assert.True with csharp-xunit provenance", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "csharp/tests/FooTests.cs",
      source: [
        "using Xunit;",
        "public class FooTests {",
        "  public void Sample() {",
        "    Assert.Equal(1, x);",
        "    Assert.True(flag);",
        "  }",
        "}",
      ].join("\n"),
    });
    assert.equal(result.observations.length, 2);
    assert.deepEqual(result.observations.map((item) => item.kind), ["behavior", "behavior"]);
    assert.equal(result.observations.every((item) => item.provenance === "csharp-xunit"), true);
  });

  it("X2 normalizes Assert.Throws as failure", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: [
        "using Xunit;",
        "Assert.Throws<PayloadException>(() => Parse());",
      ].join("\n"),
    });
    assert.equal(result.observations.length, 1);
    assert.equal(result.observations[0]?.kind, "failure");
  });

  it("T-PRE-01: preflight lists Assert.DoesNotContain with line number", () => {
    const unsupported = preflightCsharpAssertions({
      testCaseId: "PayloadParserTests.cs",
      source: [
        "using Xunit;",
        "[Fact]",
        "public void Test_x() {",
        '  Assert.DoesNotContain("x", list);',
        "}",
      ].join("\n"),
    });
    assert.ok(unsupported.some((item) => item.message.includes("DoesNotContain")));
    assert.equal(unsupported[0]?.source.line, 4);
  });

  it("T-PRE-02: preflight is empty when only supported xUnit asserts appear", () => {
    const unsupported = preflightCsharpAssertions({
      source: "using Xunit;\nAssert.True(1 == 1);",
    });
    assert.equal(unsupported.length, 0);
  });

  it("X3 emits unsupported_adapter for Assert.Single", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: "using Xunit;\nAssert.Single(items);",
    });
    assert.equal(result.observations.length, 0);
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("X4 emits unsupported_adapter for Assert.Contains with StringComparison", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: 'using Xunit;\nAssert.Contains("a", s, StringComparison.Ordinal);',
    });
    assert.equal(result.observations.length, 0);
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("N1 normalizes NUnit Assert.That behavior", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: "using NUnit.Framework;\nAssert.That(x, Is.EqualTo(1));",
    });
    assert.equal(result.observations.length, 1);
    assert.equal(result.observations[0]?.provenance, "csharp-nunit");
  });

  it("N2 normalizes NUnit Assert.Throws", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: "using NUnit.Framework;\nAssert.Throws<ArgumentException>(() => { });",
    });
    assert.equal(result.observations[0]?.kind, "failure");
  });

  it("N3 emits unsupported_adapter for Assert.Pass", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: "using NUnit.Framework;\nAssert.Pass();",
    });
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("M1 normalizes MSTest Assert.AreEqual", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: "using Microsoft.VisualStudio.TestTools.UnitTesting;\nAssert.AreEqual(1, x);",
    });
    assert.equal(result.observations[0]?.provenance, "csharp-mstest");
  });

  it("M2 normalizes MSTest Assert.ThrowsException", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: "using Microsoft.VisualStudio.TestTools.UnitTesting;\nAssert.ThrowsException<InvalidOperationException>(() => { });",
    });
    assert.equal(result.observations[0]?.kind, "failure");
  });

  it("M3 emits unsupported_adapter for CollectionAssert", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: "using Microsoft.VisualStudio.TestTools.UnitTesting;\nCollectionAssert.AreEqual(a, b);",
    });
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("F1 rejects ambiguous framework usings", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: [
        "using Xunit;",
        "using NUnit.Framework;",
        "Assert.Equal(1, x);",
      ].join("\n"),
    });
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("detects C# test paths by .cs suffix", () => {
    assert.equal(detectCsharpTestClassifier("csharp/tests/FooTests.cs"), true);
    assert.equal(detectCsharpTestClassifier("internal/divide/divide_test.go"), false);
  });

  it("C1 trailing // S-20 binds; preamble emits deprecated_preamble only", () => {
    const preamble = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: [
        "using Xunit;",
        "// S-20",
        "[Fact]",
        "public void Valid_payload() {",
        "  Assert.Equal(1, x);",
        "}",
      ].join("\n"),
    });
    assert.ok(preamble.diagnostics.some((d) => d.code === "tag_binding_deprecated_preamble"));
    assert.equal(preamble.observations[0]?.statementId, "csharp-5-Assert.Equal");
    const trailing = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: [
        "using Xunit;",
        "[Fact]",
        "public void Valid_payload() {",
        "  Assert.Equal(1, x); // S-20",
        "}",
      ].join("\n"),
    });
    assert.ok(trailing.observations.some((item) => item.statementId === "S-20"));
  });

  it("C2 keeps line-local statementId when untagged", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: ["using Xunit;", "Assert.True(flag);"].join("\n"),
    });
    assert.equal(result.observations[0]?.statementId, "csharp-2-Assert.True");
  });

  it("C4 binds AssertRejected call sites to trailing S-nn tags", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "PayloadParserTests.cs",
      source: [
        "using Xunit;",
        "public class PayloadParserTests {",
        "  [Fact]",
        "  public void Unknown_field() {",
        '    AssertRejected(json, "unknown field"); // S-04',
        "  }",
        "  private static void AssertRejected(string j, string m) {",
        "    Assert.Throws<Exception>(() => { });",
        "  }",
        "}",
      ].join("\n"),
    });
    assert.ok(
      result.observations.some(
        (item) => item.statementId === "S-04" && item.value.startsWith("AssertRejected"),
      ),
    );
    assert.ok(
      result.observations.some(
        (item) => item.statementId === "S-04" && item.source.line === 8 && item.evidenceBinding === "statement_tag",
      ),
      "helper body inner Assert.Throws inherits method S-nn tag",
    );
  });

  it("C2 emits helper_assertion_unbound when AssertRejected has no method tag", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: [
        "using Xunit;",
        "public class T {",
        "  [Fact]",
        "  public void Untagged() { AssertRejected(\"x\"); }",
        "  private static void AssertRejected(string j) { Assert.True(false); }",
        "}",
      ].join("\n"),
    });
    assert.ok(result.diagnostics.some((item) => item.code === "helper_assertion_unbound"));
    assert.equal(result.observations.some((item) => item.value.startsWith("AssertRejected")), false);
  });

  // [IMPL-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE] [ARCH-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE] [REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE]
  // How: COLLAPSE_REJECTION_ASSERTION_CHAIN suppresses redundant message asserts on same S-nn as Assert.Throws.
  it("R1 suppresses behavior obs for message assert chained to Throws on same S-nn", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "PayloadParserTests.cs",
      source: [
        "using Xunit;",
        "public class PayloadParserTests {",
        "  [Fact]",
        "  public void Bad_payload() {",
        "    var ex = Assert.Throws<PayloadException>(() => Parse()); // S-06",
        "    Assert.True(ex.Message.Contains(\"bad\")); // S-06",
        "  }",
        "}",
      ].join("\n"),
    });
    const s06 = result.observations.filter((item) => item.statementId === "S-06");
    assert.equal(s06.length, 1);
    assert.equal(s06[0]?.kind, "failure");
  });

  it("R2 keeps two behavior obs when two Assert.True share S-nn without Throws", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "T.cs",
      source: [
        "using Xunit;",
        "public class T {",
        "  [Fact]",
        "  public void Dual() {",
        "    Assert.True(a); // S-06",
        "    Assert.True(b); // S-06",
        "  }",
        "}",
      ].join("\n"),
    });
    const s06 = result.observations.filter((item) => item.statementId === "S-06");
    assert.equal(s06.length, 2);
    assert.ok(s06.every((item) => item.kind === "behavior"));
  });

  it("R3 keeps both obs when Throws and message assert use different S-nn tags", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "T.cs",
      source: [
        "using Xunit;",
        "public class T {",
        "  [Fact]",
        "  public void Split_tags() {",
        "    var ex = Assert.Throws<PayloadException>(() => Parse()); // S-06",
        "    Assert.True(ex.Message.Contains(\"bad\")); // S-07",
        "  }",
        "}",
      ].join("\n"),
    });
    const kinds = result.observations.map((item) => item.kind);
    assert.deepEqual(kinds, ["failure", "behavior"]);
    assert.equal(result.observations[0]?.statementId, "S-06");
    assert.equal(result.observations[1]?.statementId, "S-07");
  });

  it("R4 regression: tagged Throws-only still emits one failure obs", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "T.cs",
      source: [
        "using Xunit;",
        "public class T {",
        "  [Fact]",
        "  public void Throws_only() {",
        "    Assert.Throws<PayloadException>(() => Parse()); // S-06",
        "  }",
        "}",
      ].join("\n"),
    });
    assert.equal(result.observations.length, 1);
    assert.equal(result.observations[0]?.kind, "failure");
    assert.equal(result.observations[0]?.statementId, "S-06");
  });

  it("C3 multi-tag trailing line emits one observation per statement id", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      source: [
        "using Xunit;",
        "[Fact]",
        "public void Zero_byte() {",
        "  Assert.Empty(items); // S-14, S-16",
        "}",
      ].join("\n"),
    });
    const ids = result.observations.map((item) => item.statementId);
    assert.deepEqual(ids, ["S-14", "S-16"]);
  });

  it("T-REJ-02: suppresses Assert.True(ex.Message…) chained to Throws on same S-nn", () => {
    const result = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "PayloadParserTests.cs",
      source: [
        "using Xunit;",
        "public class PayloadParserTests {",
        "  [Fact]",
        "  public void Bad_payload() {",
        "    var ex = Assert.Throws<PayloadException>(() => Parse()); // S-06",
        "    Assert.True(ex.Message.StartsWith(\"bad\")); // S-06",
        "  }",
        "}",
      ].join("\n"),
    });
    const s06 = result.observations.filter((item) => item.statementId === "S-06");
    assert.equal(s06.length, 1);
    assert.equal(s06[0]?.kind, "failure");
  });

  it("T-REJ-03: rejection chain yields no behavior obs for same S-nn at core", async () => {
    const { classifyFidelity, normalizeFidelityEvidence } = await import("./core.js");
    const parsed = parseCsharpTestEvidence({
      sourceRevision: "cs-rev-1",
      testCaseId: "PayloadParserTests.cs",
      source: [
        "using Xunit;",
        "public class PayloadParserTests {",
        "  [Fact]",
        "  public void Bad_payload() {",
        "    var ex = Assert.Throws<PayloadException>(() => Parse()); // S-06",
        "    Assert.True(ex.Message.Contains(\"bad\")); // S-06",
        "  }",
        "}",
      ].join("\n"),
    });
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: [{ id: "S-06", kind: "failure", value: "reject bad payload", order: 6 }],
      testEvidence: parsed.observations,
      productionEvidence: [],
    });
    const result = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" });
    assert.equal(
      result.findings.some((f) => f.kind === "informational" && f.proofBoundary === "tag_bound_semantic"),
      false,
    );
  });
});