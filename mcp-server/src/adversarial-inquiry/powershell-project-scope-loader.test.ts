import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { loadProjectScope, resolveModeBManifestProfile } from "./project-scope-loader.js";

const fixtureRoot = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "../../test/fixtures/adversarial-inquiry-powershell-mode-b/mini-project",
);

const baseInput = {
  projectRoot: fixtureRoot,
  tiedBasePath: path.join(fixtureRoot, "tied-project"),
  requestToken: "REQ-FIXTURE-ADVERSARIAL",
  implToken: "IMPL-FIXTURE-ADVERSARIAL",
  testPath: "tests/harness.ps1",
  productionPath: "src/Install.ps1",
  productionEvidencePath: "production-evidence/sample-divide-good.json",
};

describe("BUILD_PROJECT_INQUIRY_INPUT PowerShell project scope loader REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("S1 selects powershell classifier for .ps1 paths", () => {
    assert.deepEqual(resolveModeBManifestProfile("tests/test-fetch-installer.ps1"), {
      languages: ["powershell"],
      testClassifiers: ["powershell"],
    });
  });

  it("S2 rejects .psm1", () => {
    const result = resolveModeBManifestProfile("tests/module.psm1");
    assert.ok("code" in result);
    if ("code" in result) assert.equal(result.code, "INVALID_INPUT");
  });

  it("S3 loads harness fixture project scope", async () => {
    const result = await loadProjectScope(baseInput);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.deepEqual(result.scope.manifest.testClassifiers, ["powershell"]);
      assert.match(result.scope.testSource, /Test-Refusal/);
    }
  });

  it("S5 leaves csharp profile unchanged", () => {
    assert.deepEqual(resolveModeBManifestProfile("csharp/Foo.cs"), {
      languages: ["csharp"],
      testClassifiers: ["csharp"],
    });
  });
});