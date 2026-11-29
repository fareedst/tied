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
  "../../test/fixtures/adversarial-inquiry-csharp-mode-b",
);
const projectRoot = path.join(fixtureRoot, "mini-project");

function fixtureInput(caseName: string): ModeBInput {
  const inputPath = path.join(fixtureRoot, "cases", caseName, "mode-b-input.json");
  const source = fs.readFileSync(inputPath, "utf8").replaceAll("__PROJECT_ROOT__", projectRoot);
  return JSON.parse(source) as ModeBInput;
}

describe("BUILD_PROJECT_INQUIRY_INPUT C# project orchestrator REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  // [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: normalize C# test evidence through the csharp adapter.
  it("O1 builds a normalized checklist input from the good xUnit project case", async () => {
    const result = await buildProjectInquiryInput(fixtureInput("case-good-xunit"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.input.fidelity.testEvidence.length >= 2, true);
      assert.equal((result.input.provenance as { adapter?: string }).adapter, "csharp");
      assert.equal(
        result.input.fidelity.testEvidence.every((item) => item.provenance === "csharp-xunit"),
        true,
      );
    }
  });

  it("O2 matches csharp-nunit provenance for NUnit fixture", async () => {
    const result = await buildProjectInquiryInput(fixtureInput("case-good-nunit"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.input.fidelity.testEvidence[0]?.provenance, "csharp-nunit");
    }
  });

  it("O2 matches csharp-mstest provenance for MSTest fixture", async () => {
    const result = await buildProjectInquiryInput(fixtureInput("case-good-mstest"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.input.fidelity.testEvidence[0]?.provenance, "csharp-mstest");
    }
  });

  it("T-PRE-03: fails orchestrator before inquiry when preflight finds unsupported C# asserts", async () => {
    const built = await buildProjectInquiryInput(fixtureInput("case-unsupported-assertion"));
    assert.equal(built.ok, false);
    if (!built.ok) {
      assert.equal(built.stage, "project-orchestrator");
      assert.equal(built.error.code, "CSHARP_ASSERT_PREFLIGHT_FAILED");
      assert.ok((built.error.diagnostics?.length ?? 0) > 0);
    }

    const result = await runProjectInquiry(fixtureInput("case-unsupported-assertion"));
    assert.equal(result.ok, false);
    if (!result.ok && "error" in result) {
      assert.equal(result.error.code, "CSHARP_ASSERT_PREFLIGHT_FAILED");
    }
  });

  it("O3 fails closed for unknown test classifiers without Minitest fallback", async () => {
    const loaded = await loadProjectScope({
      projectRoot,
      tiedBasePath: path.join(projectRoot, "tied-project"),
      requestToken: "REQ-FIXTURE-ADVERSARIAL",
      implToken: "IMPL-FIXTURE-ADVERSARIAL",
      testPath: "csharp/tests/DivideTests.cs",
      productionPath: "csharp/src/Divide.cs",
      productionEvidencePath: "production-evidence/sample-divide-good.json",
    });
    assert.equal(loaded.ok, true);
    if (!loaded.ok) return;
    const scope = {
      ...loaded.scope,
      manifest: { ...loaded.scope.manifest, testClassifiers: ["typo-unknown"] },
    };
    const parsed = parseProjectTestEvidence(scope, "csharp/tests/DivideTests.cs", "block-rev");
    assert.ok("code" in parsed);
    if ("code" in parsed) {
      assert.equal(parsed.code, "INVALID_INPUT");
      assert.match(parsed.message, /typo-unknown/);
    }
  });
});