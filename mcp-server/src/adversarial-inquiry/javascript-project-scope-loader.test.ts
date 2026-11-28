import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { loadProjectScope, resolveModeBManifestProfile } from "./project-scope-loader.js";

const fixtureRoot = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "../../test/fixtures/adversarial-inquiry-javascript-mode-b/mini-project",
);

const baseInput = {
  projectRoot: fixtureRoot,
  tiedBasePath: path.join(fixtureRoot, "tied-project"),
  requestToken: "REQ-FIXTURE-ADVERSARIAL",
  implToken: "IMPL-FIXTURE-ADVERSARIAL",
  testPath: "ts/tests/divide.test.ts",
  productionPath: "ts/src/divide.ts",
  productionEvidencePath: "production-evidence/sample-divide-good.json",
};

describe("BUILD_PROJECT_INQUIRY_INPUT JavaScript project scope loader REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  // [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: validate JavaScript test paths with realpath confinement.
  it("S1 selects javascript classifier for .test.ts paths", () => {
    assert.deepEqual(resolveModeBManifestProfile("src/foo.test.ts"), {
      languages: ["javascript"],
      testClassifiers: ["javascript"],
    });
  });

  it("S1b selects javascript classifier for .spec.js paths", () => {
    assert.deepEqual(resolveModeBManifestProfile("src/foo.spec.js"), {
      languages: ["javascript"],
      testClassifiers: ["javascript"],
    });
  });

  it("S1c selects javascript classifier for __tests__ paths", () => {
    assert.deepEqual(resolveModeBManifestProfile("src/__tests__/bar.ts"), {
      languages: ["javascript"],
      testClassifiers: ["javascript"],
    });
  });

  it("S2 rejects plain .ts without test suffix", () => {
    const result = resolveModeBManifestProfile("src/foo.ts");
    assert.ok("code" in result);
    if ("code" in result) assert.equal(result.code, "INVALID_INPUT");
  });

  it("S3 loads an explicit Vitest project scope", async () => {
    const result = await loadProjectScope(baseInput);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.deepEqual(result.scope.manifest.languages, ["javascript"]);
      assert.deepEqual(result.scope.manifest.testClassifiers, ["javascript"]);
      assert.match(result.scope.testSource, /vitest/);
    }
  });

  it("S5 leaves csharp profile unchanged", () => {
    assert.deepEqual(resolveModeBManifestProfile("csharp/tests/Foo.cs"), {
      languages: ["csharp"],
      testClassifiers: ["csharp"],
    });
  });

  it("S4 rejects path escape", async () => {
    const result = await loadProjectScope({
      ...baseInput,
      testPath: "../escape.test.ts",
    });
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.error.code, "UNSAFE_PATH");
  });
});