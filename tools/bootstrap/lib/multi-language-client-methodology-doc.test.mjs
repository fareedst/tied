/**
 * [REQ-TIED_MULTI_LANGUAGE_CLIENT] — inherited guide + client-development-index link.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

import { loadManifest } from "./constants.mjs";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../..");
const DOC = path.join(REPO_ROOT, "tied-bundle/docs/multi-language-client-implementation.md");
const INDEX = path.join(REPO_ROOT, "tied-bundle/docs/client-development-index.md");
const GLOSSARY = path.join(REPO_ROOT, "tied-bundle/vocab/multi-language-implementation.md");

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
    const text = fs.readFileSync(GLOSSARY, "utf8");
    assert.match(text, /behavioral ARCH/i);
    assert.match(text, /language suffix/i);
  });

  it("client-development-index links the guide", () => {
    const index = fs.readFileSync(INDEX, "utf8");
    assert.match(index, /multi-language-client-implementation\.md/);
  });
});