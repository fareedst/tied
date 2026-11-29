import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  extractStatementTagIds,
  inheritedMethodStatementTags,
  isCommentOnlyLine,
  parseStatementTagsFromLine,
  resolveStatementIdsForObservation,
} from "./statement-tag-binding.js";

describe("statement tag binding REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("T-BIND-01: preamble // S-06 does not bind; trailing tags bind", () => {
    const lines = [
      "using Xunit;",
      "  // S-06",
      "  [Fact]",
      "  public void Sample() {",
      "    Assert.Equal(1, x);",
      "  }",
    ];
    const preambleOnly = resolveStatementIdsForObservation("csharp-5-Assert.Equal", lines, 4, "csharp");
    assert.deepEqual(preambleOnly, ["csharp-5-Assert.Equal"]);
    const linesTrailing = [
      "  [Fact]",
      "  public void Sample() {",
      "    Assert.Equal(1, x); // S-06",
      "  }",
    ];
    const trailing = resolveStatementIdsForObservation("csharp-3-Assert.Equal", linesTrailing, 2, "csharp");
    assert.deepEqual(trailing, ["S-06"]);
  });

  it("B2 expands comma-separated trailing tags on assertion line", () => {
    const tags = parseStatementTagsFromLine("Assert.Empty(items); // S-14, S-16, S-17, S-18");
    assert.deepEqual(tags, ["S-14", "S-16", "S-17", "S-18"]);
    const lines = [
      "[Fact]",
      "public void Zero_byte() {",
      "  Assert.Empty(items); // S-14, S-16, S-17, S-18",
      "}",
    ];
    const ids = resolveStatementIdsForObservation("csharp-3-Assert.Empty", lines, 2, "csharp");
    assert.deepEqual(ids, ["S-14", "S-16", "S-17", "S-18"]);
  });

  it("B3 line trailing tag is authoritative", () => {
    const lines = [
      "  // S-20",
      "  Assert.Equal(1, x); // S-05",
    ];
    const ids = resolveStatementIdsForObservation("csharp-2-Assert.Equal", lines, 1, "csharp");
    assert.deepEqual(ids, ["S-05"]);
  });

  it("B4 narrative comment without S-nn does not bind", () => {
    const tags = parseStatementTagsFromLine("// Each test that covers an IMPL block carries a tag.");
    assert.deepEqual(tags, []);
  });

  it("helper asserts do not inherit tags from distant [Fact] methods", () => {
    const lines = [
      "public class T {",
      "  // S-20",
      "  [Fact]",
      "  public void Valid() { Assert.Equal(1, x); }",
      "  private static void Helper() {",
      "    Assert.Throws<Ex>(() => { });",
      "  }",
      "}",
    ];
    const ids = resolveStatementIdsForObservation("csharp-6-Assert.Throws", lines, 5, "csharp");
    assert.deepEqual(ids, ["csharp-6-Assert.Throws"]);
  });

  it("B5 preamble method tags are not inherited after canonical binding", () => {
    const lines = [
      "// S-99",
      "public class PayloadParserTests {",
      "  // S-20",
      "  [Fact]",
      "  public void Sample() {",
      "    Assert.Equal(1, x);",
      "  }",
    ];
    const ids = resolveStatementIdsForObservation("csharp-7-Assert.Equal", lines, 6, "csharp");
    assert.deepEqual(ids, ["csharp-7-Assert.Equal"]);
  });

  it("B6 Ruby trailing # S-03 on assertion line", () => {
    const lines = [
      "def test_foo",
      "  assert_equal 1, x # S-03",
      "end",
    ];
    const ids = resolveStatementIdsForObservation("minitest-2-assert_equal", lines, 1, "ruby");
    assert.deepEqual(ids, ["S-03"]);
  });

  it("extractStatementTagIds deduplicates order", () => {
    assert.deepEqual(extractStatementTagIds("S-01 and S-02"), ["S-01", "S-02"]);
  });

  it("isCommentOnlyLine", () => {
    assert.equal(isCommentOnlyLine("  // S-20"), true);
    assert.equal(isCommentOnlyLine("Assert.Equal(1, x); // S-05"), false);
  });

  it("T1 PowerShell trailing # S-02 on Test-Refusal line", () => {
    const lines = [
      "Test-Refusal 'F01' 't' $x @() 1 'msg' # S-02",
    ];
    const ids = resolveStatementIdsForObservation("powershell-1-Test-Refusal", lines, 0, "powershell");
    assert.deepEqual(ids, ["S-02"]);
  });
});