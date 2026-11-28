import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  defaultCsharpClassNameFromTestPath,
  findCsharpClassLineRange,
  lineWithinCsharpClass,
} from "./csharp-class-scope.js";

describe("csharp class scope REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("derives class name from test path", () => {
    assert.equal(
      defaultCsharpClassNameFromTestPath("csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs"),
      "PayloadParserTests",
    );
  });

  it("finds class line range", () => {
    const lines = [
      "public class PayloadParserTests {",
      "  [Fact]",
      "  public void A() {}",
      "}",
      "public class OtherTests {",
      "  [Fact]",
      "  public void B() {}",
      "}",
    ];
    const range = findCsharpClassLineRange(lines, "PayloadParserTests");
    assert.ok(range);
    assert.equal(range!.startLine, 1);
    assert.equal(range!.endLine, 4);
    assert.equal(lineWithinCsharpClass(4, range), true);
    assert.equal(lineWithinCsharpClass(6, range), false);
  });
});