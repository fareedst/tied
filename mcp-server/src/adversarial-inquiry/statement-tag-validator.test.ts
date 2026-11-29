import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validateStatementTagPlacement } from "./statement-tag-validator.js";

describe("statement tag placement validator REQ-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING", () => {
  it("T-BIND-01: preamble-only tag yields tag_binding_deprecated_preamble", () => {
    const source = [
      "using Xunit;",
      "public class T {",
      "  // S-06",
      "  [Fact]",
      "  public void Sample() {",
      "    Assert.Equal(1, x);",
      "  }",
      "}",
    ].join("\n");
    const diagnostics = validateStatementTagPlacement(source);
    assert.ok(diagnostics.some((d) => d.code === "tag_binding_deprecated_preamble"));
    assert.ok(diagnostics.some((d) => d.statementIds.includes("S-06")));
  });

  it("T-BIND-03: class-level tag yields tag_binding_anchor_mismatch", () => {
    const source = [
      "// S-99",
      "public class PayloadParserTests {",
      "  [Fact]",
      "  public void Sample() { Assert.Equal(1, x); }",
      "}",
    ].join("\n");
    const diagnostics = validateStatementTagPlacement(source);
    assert.ok(diagnostics.some((d) => d.code === "tag_binding_anchor_mismatch"));
  });

  it("trailing tag on assertion line produces no placement diagnostic", () => {
    const source = [
      "using Xunit;",
      "public class T {",
      "  [Fact]",
      "  public void Sample() {",
      "    Assert.Equal(1, x); // S-06",
      "  }",
      "}",
    ].join("\n");
    assert.equal(validateStatementTagPlacement(source).length, 0);
  });
});