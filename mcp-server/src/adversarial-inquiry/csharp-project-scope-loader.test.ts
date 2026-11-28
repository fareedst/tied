import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { loadProjectScope, resolveModeBManifestProfile } from "./project-scope-loader.js";

const fixtureRoot = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "../../test/fixtures/adversarial-inquiry-csharp-mode-b/mini-project",
);

const baseInput = {
  projectRoot: fixtureRoot,
  tiedBasePath: path.join(fixtureRoot, "tied-project"),
  requestToken: "REQ-FIXTURE-ADVERSARIAL",
  implToken: "IMPL-FIXTURE-ADVERSARIAL",
  testPath: "csharp/tests/DivideTests.cs",
  productionPath: "csharp/src/Divide.cs",
  productionEvidencePath: "production-evidence/sample-divide-good.json",
};

describe("BUILD_PROJECT_INQUIRY_INPUT C# project scope loader REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  // [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: validate C# .cs paths with realpath confinement.
  it("S1 selects csharp classifier for .cs paths", () => {
    assert.deepEqual(resolveModeBManifestProfile("csharp/tests/FooTests.cs"), {
      languages: ["csharp"],
      testClassifiers: ["csharp"],
    });
  });

  it("S3 loads an explicit C# project scope with csharp manifest profile", async () => {
    const result = await loadProjectScope(baseInput);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.deepEqual(result.scope.manifest.languages, ["csharp"]);
      assert.deepEqual(result.scope.manifest.testClassifiers, ["csharp"]);
      assert.match(result.scope.testSource, /using Xunit/);
      assert.match(result.scope.productionSource, /class Divide/);
    }
  });

  it("S2 rejects unsupported test_path extensions before reading", async () => {
    const result = await loadProjectScope({
      ...baseInput,
      testPath: "internal/divide/divide.spec.ts",
    });
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.error.code, "INVALID_INPUT");
  });

  it("S4 rejects traversal before reading a declared C# source path", async () => {
    const result = await loadProjectScope({
      ...baseInput,
      testPath: "../escape.cs",
    });
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.error.code, "UNSAFE_PATH");
  });

  it("rejects symlinked C# paths that resolve outside the project", async () => {
    const outsideRoot = fs.mkdtempSync(path.join(os.tmpdir(), "adversarial-inquiry-csharp-outside-"));
    const outsideFile = path.join(outsideRoot, "outside.cs");
    const link = path.join(fixtureRoot, "csharp", "tests", "symlink_escape.cs");
    fs.mkdirSync(path.dirname(link), { recursive: true });
    fs.writeFileSync(outsideFile, "using Xunit;\npublic class X { }\n", "utf8");
    try {
      fs.symlinkSync(outsideFile, link);
      const result = await loadProjectScope({
        ...baseInput,
        testPath: "csharp/tests/symlink_escape.cs",
      });
      assert.equal(result.ok, false);
      if (!result.ok) assert.equal(result.error.code, "UNSAFE_PATH");
    } finally {
      fs.rmSync(link, { force: true });
      fs.rmSync(outsideRoot, { recursive: true, force: true });
    }
  });
});