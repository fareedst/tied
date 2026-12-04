/**
 * [REQ-TIED_MULTI_LANGUAGE_CLIENT] [REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD] — inherited guide + client-development-index link.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

import { loadManifest } from "./constants.mjs";
import { resolveStoreMethodologyIndexRoot, resolveStoreVocabDir } from "./methodology-bundle.mjs";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../..");
const DOC = path.join(REPO_ROOT, "tied-bundle/docs/multi-language-client-implementation.md");
const INDEX = path.join(REPO_ROOT, "tied-bundle/docs/client-development-index.md");
const GLOSSARY = path.join(REPO_ROOT, "tied-bundle/vocab/multi-language-implementation.md");
const INSTALL_SOURCE_GLOSSARY = path.join(
  resolveStoreVocabDir(REPO_ROOT),
  "multi-language-implementation.md",
);
const TEMPLATE = path.join(
  REPO_ROOT,
  "tied-bundle/templates/multi-language-test-strategy.v1.template.md",
);

describe("multi-language dogfood doc contract [REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD]", () => {
  it("guide reflects tri-spine pilot (not Go-planned-only worked example)", () => {
    const text = fs.readFileSync(DOC, "utf8");
    assert.doesNotMatch(text, /Go is planned/i);
    assert.match(text, /tri-spine/i);
    assert.match(text, /verify-spines/i);
    assert.match(text, /_TS/);
  });

  it("guide documents metric-aligned witnesses", () => {
    const text = fs.readFileSync(DOC, "utf8");
    assert.match(text, /metric-aligned witness/i);
  });

  it("project vocab defines tri-spine, _TS, and verify-spines", () => {
    const text = fs.readFileSync(INSTALL_SOURCE_GLOSSARY, "utf8");
    assert.match(text, /tri-spine/i);
    assert.match(text, /\*\*_TS\*\*/);
    assert.match(text, /verify-spines/i);
    assert.match(text, /Wave B/i);
  });

  it("test-strategy template lists TypeScript spine and metric column", () => {
    const text = fs.readFileSync(TEMPLATE, "utf8");
    assert.match(text, /TypeScript/i);
    assert.match(text, /metric/i);
  });
});

describe("multi-language client methodology doc contract [REQ-TIED_MULTI_LANGUAGE_CLIENT]", () => {
  it("DOCS_TO_COPY includes multi-language-client-implementation.md", () => {
    const manifest = loadManifest();
    assert.ok(manifest.DOCS_TO_COPY.includes("multi-language-client-implementation.md"));
  });

  it("guide documents ownership matrix, parity classes, and LEAP rules", () => {
    const text = fs.readFileSync(DOC, "utf8");
    assert.match(text, /Ownership matrix/i);
    assert.match(text, /Parity classes/i);
    assert.match(text, /\*\*A \(mandatory\)\*\*/);
    assert.match(text, /LEAP/i);
    assert.match(text, /implementation spine/i);
  });

  it("glossary defines behavioral ARCH and language suffix", () => {
    const text = fs.readFileSync(INSTALL_SOURCE_GLOSSARY, "utf8");
    assert.match(text, /behavioral ARCH/i);
    assert.match(text, /language suffix/i);
  });

  it("linked-install vocab source includes glossary (tied-project/vocab)", () => {
    assert.ok(
      fs.existsSync(INSTALL_SOURCE_GLOSSARY),
      `missing bootstrap vocab source: ${INSTALL_SOURCE_GLOSSARY}`,
    );
    const manifest = loadManifest();
    for (const rel of manifest.MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES ?? []) {
      if (!rel.startsWith("vocab/")) continue;
      const basename = path.basename(rel);
      const installPath = path.join(resolveStoreVocabDir(REPO_ROOT), basename);
      assert.ok(
        fs.existsSync(installPath),
        `MULTI_LANGUAGE vocab must exist under resolveStoreVocabDir: ${installPath}`,
      );
    }
  });

  it("client-development-index links the guide", () => {
    const index = fs.readFileSync(INDEX, "utf8");
    assert.match(index, /multi-language-client-implementation\.md/);
  });

  it("methodology bundle indexes list inherited multi-language tokens", () => {
    const bundleRoot = resolveStoreMethodologyIndexRoot(REPO_ROOT);
    const reqYaml = fs.readFileSync(path.join(bundleRoot, "requirements.yaml"), "utf8");
    const archYaml = fs.readFileSync(path.join(bundleRoot, "architecture-decisions.yaml"), "utf8");
    const implYaml = fs.readFileSync(path.join(bundleRoot, "implementation-decisions.yaml"), "utf8");
    assert.match(reqYaml, /^REQ-TIED_MULTI_LANGUAGE_CLIENT:/m);
    assert.match(archYaml, /^ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT:/m);
    assert.match(implYaml, /^IMPL-TIED_MULTI_LANGUAGE_CLIENT_GUIDE:/m);
  });
});