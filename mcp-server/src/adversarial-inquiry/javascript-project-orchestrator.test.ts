import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  buildProjectInquiryInput,
  parseProjectTestEvidence,
  runProjectInquiry,
  type ModeBInput,
} from "./project-orchestrator.js";
import { loadProjectScope } from "./project-scope-loader.js";

const fixtureRoot = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "../../test/fixtures/adversarial-inquiry-javascript-mode-b",
);
const projectRoot = path.join(fixtureRoot, "mini-project");

function fixtureInput(caseName: string): ModeBInput {
  const inputPath = path.join(fixtureRoot, "cases", caseName, "mode-b-input.json");
  const source = fs.readFileSync(inputPath, "utf8").replaceAll("__PROJECT_ROOT__", projectRoot);
  return JSON.parse(source) as ModeBInput;
}

describe("BUILD_PROJECT_INQUIRY_INPUT JavaScript project orchestrator REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  // [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: normalize JavaScript test evidence through the javascript adapter.
  it("O1 builds a normalized checklist input from the good Vitest project case", async () => {
    const result = await buildProjectInquiryInput(fixtureInput("case-good-vitest"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.input.fidelity.testEvidence.length >= 2, true);
      assert.equal((result.input.provenance as { adapter?: string }).adapter, "javascript");
      assert.equal(
        result.input.fidelity.testEvidence.every((item) => item.provenance === "javascript-vitest"),
        true,
      );
    }
  });

  it("O2 matches javascript-jest provenance for Jest fixture", async () => {
    const result = await buildProjectInquiryInput(fixtureInput("case-good-jest"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.input.fidelity.testEvidence[0]?.provenance, "javascript-jest");
    }
  });

  it("O2 matches javascript-node-test provenance for node:test fixture", async () => {
    const result = await buildProjectInquiryInput(fixtureInput("case-good-node-test"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.input.fidelity.testEvidence[0]?.provenance, "javascript-node-test");
    }
  });

  it("returns UNRESOLVED with unsupported_adapter for unsupported constructs", async () => {
    const result = await runProjectInquiry(fixtureInput("case-unsupported-assertion"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.verdict, "UNRESOLVED");
      assert.ok(result.diagnostics?.includes("unsupported_adapter"));
    }
  });

  it("O3 fails closed for unknown test classifiers without Minitest fallback", async () => {
    const loaded = await loadProjectScope({
      projectRoot,
      tiedBasePath: path.join(projectRoot, "tied-project"),
      requestToken: "REQ-FIXTURE-ADVERSARIAL",
      implToken: "IMPL-FIXTURE-ADVERSARIAL",
      testPath: "ts/tests/divide.test.ts",
      productionPath: "ts/src/divide.ts",
      productionEvidencePath: "production-evidence/sample-divide-good.json",
    });
    assert.equal(loaded.ok, true);
    if (!loaded.ok) return;
    const scope = {
      ...loaded.scope,
      manifest: { ...loaded.scope.manifest, testClassifiers: ["typo-unknown"] },
    };
    const parsed = parseProjectTestEvidence(scope, "ts/tests/divide.test.ts", "block-rev");
    assert.ok("code" in parsed);
    if ("code" in parsed) {
      assert.equal(parsed.code, "INVALID_INPUT");
      assert.match(parsed.message, /typo-unknown/);
    }
  });
});