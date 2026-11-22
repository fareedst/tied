import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

import { validateInstructionMarkdown } from "./validate.js";

const fixturesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures");

function readFixture(name: string): string {
  return fs.readFileSync(path.join(fixturesDir, name), "utf8");
}

const examplePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../tied-project/working/REQ-TIED_MARKDOWN_PROCESS_SEMANTICS/evidence/instruction-contract.v1.example.md",
);

// [IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
describe("T-MIPS-VAL validateInstructionMarkdown", () => {
  it("T-MIPS-VAL-01 accepts instruction-contract.v1 example", () => {
    const text = fs.readFileSync(examplePath, "utf8");
    const result = validateInstructionMarkdown(text, { mode: "emitter" });
    assert.equal(result.ok, true);
    assert.equal(result.diagnostics.filter((d) => d.severity === "fatal").length, 0);
  });

  it("T-MIPS-VAL-02 naked bash is fatal in emitter mode", () => {
    const result = validateInstructionMarkdown(readFixture("naked-bash.md"), {
      mode: "emitter",
    });
    assert.equal(result.ok, false);
    assert.ok(result.diagnostics.some((d) => d.code === "NAKED_BASH_FENCE"));
  });

  it("T-MIPS-VAL-02 naked bash is warning in corpus mode", () => {
    const result = validateInstructionMarkdown(readFixture("naked-bash.md"), {
      mode: "corpus",
    });
    assert.equal(result.ok, true);
    const bash = result.diagnostics.find((d) => d.code === "NAKED_BASH_FENCE");
    assert.equal(bash?.severity, "warning");
  });

  it("T-MIPS-VAL-03 duplicate id, missing success_criteria, invalid role", () => {
    const dup = validateInstructionMarkdown(readFixture("duplicate-id.md"), {
      mode: "emitter",
    });
    assert.equal(dup.ok, false);
    assert.ok(dup.diagnostics.some((d) => d.code === "CONTRACT_DUPLICATE_ID"));

    const miss = validateInstructionMarkdown(readFixture("missing-success.md"), {
      mode: "emitter",
    });
    assert.equal(miss.ok, false);
    assert.ok(
      miss.diagnostics.some((d) => d.code === "CONTRACT_MISSING_SUCCESS_CRITERIA"),
    );
    assert.ok(miss.diagnostics.some((d) => d.taskId === "TASK-no-success"));

    const role = validateInstructionMarkdown(readFixture("invalid-role.md"), {
      mode: "emitter",
    });
    assert.equal(role.ok, false);
    assert.ok(role.diagnostics.some((d) => d.code === "CONTRACT_INVALID_ROLE"));
  });
});