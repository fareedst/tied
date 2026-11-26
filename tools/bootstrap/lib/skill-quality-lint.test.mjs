/**
 * [REQ-TIED_SKILL_QUALITY_CONTRACT] [ARCH-TIED_SKILL_QUALITY_CONTRACT] [IMPL-TIED_SKILL_QUALITY_CONTRACT]
 * Summary: RED-first tests for the repo-internal skill-quality lint (hard-fail and warning rules).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { lintSkillQuality } from "./skill-quality-lint.mjs";

const COMPLIANT = `---
name: sample-skill
description: "Produces a sample stub and analysis under docs/comparisons/. Use when the caller names sample-skill."
disable-model-invocation: true
---

# sample-skill

## Procedure

1. Read the input.
   Verify: the input file exists.
2. Write the output file.
   Check: \`grep -c "## " output.md\` returns at least 3.

## Error recovery

| Failure | Fix |
| --- | --- |
| Input missing | Ask the caller for the path. |
| Output exists | Stop and report the path. |
`;

function makeSkillDir({ golden = true } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "skill-lint-"));
  if (golden) fs.writeFileSync(path.join(dir, "examples.md"), "# examples\n");
  return dir;
}

describe("lintSkillQuality hard rules", () => {
  it("passes a compliant skill with no failures", () => {
    const result = lintSkillQuality(makeSkillDir(), COMPLIANT);
    assert.deepEqual(result.failures, []);
  });

  it("T1: hard-fails when the error-recovery table is missing", () => {
    const content = COMPLIANT.replace(/## Error recovery[\s\S]*$/, "");
    const result = lintSkillQuality(makeSkillDir(), content);
    assert.ok(
      result.failures.some((f) => f.includes("missing error-recovery table")),
      `expected error-recovery failure, got ${JSON.stringify(result.failures)}`
    );
  });

  it("T2: hard-fails and names the step when a numbered step has no verification", () => {
    const content = COMPLIANT.replace("   Check: `grep -c \"## \" output.md` returns at least 3.\n", "");
    const result = lintSkillQuality(makeSkillDir(), content);
    assert.ok(
      result.failures.some((f) => f.includes("step 2 lacks verification")),
      `expected step 2 failure, got ${JSON.stringify(result.failures)}`
    );
  });

  it("T7: hard-fails when the procedure has no numbered steps", () => {
    const content = COMPLIANT.replace(/## Procedure[\s\S]*?(?=## Error recovery)/, "## Procedure\n\nAnswer the request.\n\n");
    const result = lintSkillQuality(makeSkillDir(), content);
    assert.ok(
      result.failures.some((f) => f.includes("no numbered steps")),
      `expected no-numbered-steps failure, got ${JSON.stringify(result.failures)}`
    );
  });

  it("T3: hard-fails when the description does not name an output artifact", () => {
    const content = COMPLIANT.replace(
      /description: ".*"/,
      'description: "Helps with sample work. Use when the caller asks."'
    );
    const result = lintSkillQuality(makeSkillDir(), content);
    assert.ok(
      result.failures.some((f) => f.includes("description does not name output")),
      `expected description failure, got ${JSON.stringify(result.failures)}`
    );
  });
});

describe("lintSkillQuality warning rules", () => {
  it("T4: warns (does not fail) when no golden-case file exists", () => {
    const result = lintSkillQuality(makeSkillDir({ golden: false }), COMPLIANT);
    assert.deepEqual(result.failures, []);
    assert.ok(result.warnings.some((w) => w.includes("no golden-case file")));
  });

  it("T5: warns when the body exceeds 300 lines", () => {
    const long = COMPLIANT + "\n" + "filler line\n".repeat(310);
    const result = lintSkillQuality(makeSkillDir(), long);
    assert.deepEqual(result.failures, []);
    assert.ok(result.warnings.some((w) => w.includes("body over 300 lines")));
  });

  it("T6: warns on a bare Try again recovery entry", () => {
    const content = COMPLIANT.replace("| Output exists | Stop and report the path. |", "| Output exists | Try again |");
    const result = lintSkillQuality(makeSkillDir(), content);
    assert.deepEqual(result.failures, []);
    assert.ok(result.warnings.some((w) => w.includes("bare Try again")));
  });
});
