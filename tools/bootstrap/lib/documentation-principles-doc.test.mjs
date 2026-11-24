/**
 * [REQ-TIED_DOCUMENTATION_PRINCIPLES_FOUNDATION] documentation principles are foundational.
 * Contract: the canonical guide ships in tied-bundle/docs, is copied by bootstrap,
 * and is referenced by the agent entry points and doc-generating skills.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const read = (rel) => fs.readFileSync(path.join(repoRoot, rel), "utf8");

const GUIDE = "tied-bundle/docs/documentation-principles.md";
const SHARED = "tools/bundled-prompt-type-skills/prompt-shared/documentation-principles.md";
const POINTER = "documentation-principles.md";

const WIRED = [
  "AGENTS.md",
  "tied-bundle/docs/ai-principles.md",
  "tools/bundled-prompt-type-skills/close-out/SKILL.md",
  "tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md",
  "tools/bundled-session-handoff-skill/SKILL.md",
  "tied-bundle/docs/external-service-three-wave-comparison-template.md",
];

describe("documentation principles foundation", () => {
  it("canonical guide exists under tied-bundle/docs and is marked adopted", () => {
    const body = read(GUIDE);
    assert.ok(body.startsWith("# "), "guide starts with a title");
    assert.ok(!/Proposed draft/i.test(body), "guide no longer says Proposed draft");
    assert.match(body, /Self-check/i);
  });

  it("guide is listed in manifest DOCS_TO_COPY so bootstrap ships it", () => {
    const manifest = JSON.parse(read("tools/bootstrap/manifest.json"));
    assert.ok(manifest.DOCS_TO_COPY.includes("documentation-principles.md"));
  });

  it("prompt-shared pointer exists and points at the guide", () => {
    const body = read(SHARED);
    assert.match(body, new RegExp(POINTER.replace(".", "\\.")));
    assert.match(body, /six|6-question|self-check/i);
  });

  it("AGENTS.md documents the guide in its doc table", () => {
    assert.match(read("AGENTS.md"), /documentation-principles\.md/);
  });

  it("each doc-generating skill or template references the guide", () => {
    for (const rel of WIRED) {
      assert.match(read(rel), /documentation-principles/, `${rel} references the guide`);
    }
  });

  it("no references to the old docs/design location remain in shipped content", () => {
    for (const rel of [...WIRED, GUIDE, SHARED]) {
      assert.doesNotMatch(read(rel), /docs\/design\/principles-for-documentation/, rel);
    }
  });

  it("agent-instruction-markdown-authoring links to the shipped guide", () => {
    assert.match(read("tied-bundle/docs/agent-instruction-markdown-authoring.md"), /documentation-principles\.md/);
  });
});
