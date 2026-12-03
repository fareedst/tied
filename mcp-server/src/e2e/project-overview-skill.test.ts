import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import {
  installStandaloneSkillsCopy,
  loadStandaloneClientSkills,
} from "../../../tools/bootstrap/lib/client-skills-catalog.mjs";

const repoRoot = path.resolve(import.meta.dirname, "../../..");

// [IMPL-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] [ARCH-TIED_CLIENT_PROJECT_OVERVIEW_SKILL_BOUNDARY] [REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL]
describe("project-overview skill install [REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL]", () => {
  it("loadStandaloneClientSkills includes project-overview", () => {
    const entries = loadStandaloneClientSkills(repoRoot);
    const names = entries.map((e) => e.skillName).sort();
    assert.ok(names.includes("project-overview"), names.join(","));
  });

  it("installStandaloneSkillsCopy places project-overview SKILL.md with contract markers", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pov-skill-"));
    const skillsDir = path.join(tmp, ".cursor", "skills");
    installStandaloneSkillsCopy(repoRoot, skillsDir);
    const skillPath = path.join(skillsDir, "project-overview", "SKILL.md");
    assert.ok(fs.existsSync(skillPath));
    const text = fs.readFileSync(skillPath, "utf8");
    assert.match(text, /\/project-overview/);
    assert.match(text, /docs\/PROJECT_OVERVIEW\.md/);
    assert.match(text, /Project overview/i);
    assert.match(text, /no TIED/i);
    assert.match(text, /do not edit `src\//i);
    assert.match(text, /mirror table/i);
    const refPath = path.join(repoRoot, "tools/bundled-project-overview-skill/reference.md");
    const ref = fs.readFileSync(refPath, "utf8");
    assert.match(ref, /Fig 1/i);
    assert.match(ref, /preservation report/i);
    const bundled = fs.readFileSync(
      path.join(repoRoot, "tools/bundled-project-overview-skill/SKILL.md"),
      "utf8",
    );
    assert.match(bundled, /name: project-overview/);
    assert.equal(bundled.match(/disable-model-invocation:\s*true/)?.length, 1);
    fs.rmSync(tmp, { recursive: true, force: true });
  });
});