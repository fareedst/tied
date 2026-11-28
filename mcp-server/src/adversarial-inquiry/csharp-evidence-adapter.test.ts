import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  detectCsharpTestClassifier,
  parseCsharpTestEvidence,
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
});