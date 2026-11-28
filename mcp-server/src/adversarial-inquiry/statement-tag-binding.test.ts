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
  it("B1 resolves // S-20 on line above assertion", () => {
    const lines = [
      "using Xunit;",
      "  // S-20",
      "  [Fact]",
      "  public void Sample() {",
      "    Assert.Equal(1, x);",
      "  }",
    ];
    const ids = resolveStatementIdsForObservation("csharp-5-Assert.Equal", lines, 4, "csharp");
    assert.deepEqual(ids, ["S-20"]);
  });

  it("B2 expands comma-separated method tags", () => {
    const tags = parseStatementTagsFromLine("// S-14, S-16, S-17, S-18");
    assert.deepEqual(tags, ["S-14", "S-16", "S-17", "S-18"]);
    const lines = [
      "// S-14, S-16, S-17, S-18",
      "[Fact]",
      "public void Zero_byte() {",
      "  Assert.Empty(items);",
      "}",
    ];
    const inherited = inheritedMethodStatementTags(lines, 3, "csharp");
    assert.deepEqual(inherited, ["S-14", "S-16", "S-17", "S-18"]);
    const ids = resolveStatementIdsForObservation("csharp-4-Assert.Empty", lines, 3, "csharp");
    assert.deepEqual(ids, ["S-14", "S-16", "S-17", "S-18"]);
  });

  it("B3 line trailing tag overrides inherited method tags", () => {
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

  it("B5 class-level tag is not inherited into method", () => {
    const lines = [
      "// S-99",
      "public class PayloadParserTests {",
      "  // S-20",
      "  [Fact]",
      "  public void Sample() {",
      "    Assert.Equal(1, x);",
      "  }",
    ];
    const inherited = inheritedMethodStatementTags(lines, 6, "csharp");
    assert.deepEqual(inherited, ["S-20"]);
  });

  it("B6 Ruby # S-03 before def test_", () => {
    const lines = [
      "# S-03",
      "def test_foo",
      "  assert_equal 1, x",
      "end",
    ];
    const ids = resolveStatementIdsForObservation("minitest-3-assert_equal", lines, 2, "ruby");
    assert.deepEqual(ids, ["S-03"]);
  });

  it("extractStatementTagIds deduplicates order", () => {
    assert.deepEqual(extractStatementTagIds("S-01 and S-02"), ["S-01", "S-02"]);
  });

  it("isCommentOnlyLine", () => {
    assert.equal(isCommentOnlyLine("  // S-20"), true);
    assert.equal(isCommentOnlyLine("Assert.Equal(1, x); // S-05"), false);
  });
});