import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  buildProjectInquiryInput,
  parseProjectTestEvidence,
  type ModeBInput,
} from "./project-orchestrator.js";
import { loadProjectScope } from "./project-scope-loader.js";

const fixtureRoot = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "../../test/fixtures/adversarial-inquiry-powershell-mode-b",
);
const projectRoot = path.join(fixtureRoot, "mini-project");

function fixtureInput(caseName: string): ModeBInput {
  const inputPath = path.join(fixtureRoot, "cases", caseName, "mode-b-input.json");
  const source = fs.readFileSync(inputPath, "utf8").replaceAll("__PROJECT_ROOT__", projectRoot);
  return JSON.parse(source) as ModeBInput;
}

describe("BUILD_PROJECT_INQUIRY_INPUT PowerShell project orchestrator REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("O1 builds checklist input from harness fixture", async () => {
    const result = await buildProjectInquiryInput(fixtureInput("case-good-harness"));
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.ok(result.input.fidelity.testEvidence.length >= 1);
      assert.equal((result.input.provenance as { adapter?: string }).adapter, "powershell");
      assert.equal(result.input.fidelity.testEvidence[0]?.provenance, "powershell-harness");
      assert.ok(
        result.input.fidelity.testEvidence.some((o) => o.evidenceBinding === "statement_tag"),
        "PS-T5 tagged harness fixture should emit statement_tag binding",
      );
    }
  });

  it("O3 fails closed for unknown test classifiers", async () => {
    const loaded = await loadProjectScope({
      projectRoot,
      tiedBasePath: path.join(projectRoot, "tied-project"),
      requestToken: "REQ-FIXTURE-ADVERSARIAL",
      implToken: "IMPL-FIXTURE-ADVERSARIAL",
      testPath: "tests/harness.ps1",
      productionPath: "src/Install.ps1",
      productionEvidencePath: "production-evidence/sample-divide-good.json",
    });
    assert.equal(loaded.ok, true);
    if (!loaded.ok) return;
    const scope = {
      ...loaded.scope,
      manifest: { ...loaded.scope.manifest, testClassifiers: ["typo-unknown"] },
    };
    const parsed = parseProjectTestEvidence(scope, "tests/harness.ps1", "block-rev");
    assert.ok("code" in parsed);
    if ("code" in parsed) {
      assert.equal(parsed.code, "INVALID_INPUT");
    }
  });
});