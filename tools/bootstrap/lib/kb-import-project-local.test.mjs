/**
 * [REQ-TIED_KB_IMPORT_PROJECT_LOCAL] kb-import is project-local and never distributed to TIED clients.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const selfPath = fileURLToPath(import.meta.url);
const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, "tools", "bootstrap", "manifest.json"), "utf8"));

describe("kb-import is project-local [REQ-TIED_KB_IMPORT_PROJECT_LOCAL]", () => {
  it("manifest prompt-type list does not include kb-import skills", () => {
    const names = manifest.PROMPT_TYPE_SKILL_DIRS.filter((n) => n.startsWith("kb-import"));
    assert.deepEqual(names, []);
  });

  it("manifest standalone client skills do not include kb-import-curation", () => {
    const names = manifest.BUNDLED_STANDALONE_CLIENT_SKILLS.map((e) => e.skillName);
    assert.ok(!names.some((n) => n.startsWith("kb-import")), `found: ${names.join(", ")}`);
  });

  it("sources live under tools/project-local/kb-import and not under distributed bundles", () => {
    assert.ok(fs.existsSync(path.join(repoRoot, "tools", "project-local", "kb-import")));
    assert.ok(!fs.existsSync(path.join(repoRoot, "tools", "bundled-kb-import-curation-skill")));
    assert.ok(!fs.existsSync(path.join(repoRoot, "tools", "bundled-prompt-type-skills", "kb-import-register")));
    assert.ok(!fs.existsSync(path.join(repoRoot, "tools", "bundled-prompt-type-skills", "kb-import-drift-check")));
    assert.ok(
      !fs.existsSync(path.join(repoRoot, "tools", "bundled-prompt-type-skills", "prompt-shared", "kb-import-curation-adjunct.md")),
    );
  });

  it("no live reference to the old bundled kb-import paths remains in shipped trees", () => {
    const shipped = ["tools/bundled-prompt-type-skills", "tools/bootstrap", "tied-bundle/docs"];
    const offenders = [];
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else if (p !== selfPath && /\.(md|mjs|json|yaml|tpl)$/.test(e.name)) {
          const text = fs.readFileSync(p, "utf8");
          if (/bundled-kb-import-curation-skill|bundled-prompt-type-skills\/kb-import|prompt-shared\/kb-import-curation-adjunct/.test(text)) {
            offenders.push(path.relative(repoRoot, p));
          }
        }
      }
    };
    for (const rel of shipped) walk(path.join(repoRoot, rel));
    assert.deepEqual(offenders, []);
  });
});
