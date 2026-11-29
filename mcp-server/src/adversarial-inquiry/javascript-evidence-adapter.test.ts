import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  detectJavascriptTestClassifier,
  parseJavascriptTestEvidence,
} from "./javascript-evidence-adapter.js";

describe("PARSE_JAVASCRIPT_TEST_EVIDENCE REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  // [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: normalize supported Vitest expect matchers with javascript-vitest provenance.
  it("V1 normalizes expect.toBe with javascript-vitest provenance", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      testCaseId: "src/foo.test.ts",
      source: 'import { expect, it } from "vitest";\nexpect(x).toBe(1);',
    });
    assert.equal(result.observations.length, 1);
    assert.equal(result.observations[0]?.kind, "behavior");
    assert.equal(result.observations[0]?.provenance, "javascript-vitest");
  });

  it("V2 normalizes expect.toThrow as failure", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: 'import { expect } from "vitest";\nexpect(() => fn()).toThrow();',
    });
    assert.equal(result.observations.length, 1);
    assert.equal(result.observations[0]?.kind, "failure");
  });

  it("V3 emits unsupported_adapter for toMatchSnapshot", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: 'import { expect } from "vitest";\nexpect(x).toMatchSnapshot();',
    });
    assert.equal(result.observations.length, 0);
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("J1 normalizes Jest expect.toEqual", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: 'import { expect, test } from "@jest/globals";\nexpect(x).toEqual(1);',
    });
    assert.equal(result.observations.length, 1);
    assert.equal(result.observations[0]?.provenance, "javascript-jest");
  });

  it("J2 normalizes await expect.rejects.toThrow", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: 'import { expect } from "@jest/globals";\nawait expect(p).rejects.toThrow();',
    });
    assert.equal(result.observations[0]?.kind, "failure");
  });

  it("J3 emits unsupported_adapter for expect.soft", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: 'import { expect } from "@jest/globals";\nexpect.soft(x).toBe(1);',
    });
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("N1 normalizes assert.equal with javascript-node-test provenance", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: [
        'import assert from "node:assert/strict";',
        'import { it } from "node:test";',
        "assert.equal(1, x);",
      ].join("\n"),
    });
    assert.equal(result.observations.length, 1);
    assert.equal(result.observations[0]?.provenance, "javascript-node-test");
  });

  it("N2 normalizes assert.throws as failure", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: [
        'import assert from "node:assert/strict";',
        'import { it } from "node:test";',
        "assert.throws(() => { throw new Error(); });",
      ].join("\n"),
    });
    assert.equal(result.observations[0]?.kind, "failure");
  });

  it("F1 rejects ambiguous vitest and jest imports", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: [
        'import { expect } from "vitest";',
        'import { expect as jestExpect } from "@jest/globals";',
        "expect(x).toBe(1);",
      ].join("\n"),
    });
    assert.ok(result.diagnostics.some((item) => item.code === "unsupported_adapter"));
  });

  it("J1 honors trailing // S-03 on assertion line", () => {
    const result = parseJavascriptTestEvidence({
      sourceRevision: "js-rev-1",
      source: [
        'import { expect, it } from "vitest";',
        'it("works", () => {',
        "  expect(x).toBe(1); // S-03",
        "});",
      ].join("\n"),
    });
    assert.ok(result.observations.some((item) => item.statementId === "S-03"));
  });

  it("detects JavaScript test paths by suffix patterns", () => {
    assert.equal(detectJavascriptTestClassifier("src/foo.test.ts"), true);
    assert.equal(detectJavascriptTestClassifier("src/foo.spec.js"), true);
    assert.equal(detectJavascriptTestClassifier("src/__tests__/bar.ts"), true);
    assert.equal(detectJavascriptTestClassifier("src/foo.ts"), false);
  });
});