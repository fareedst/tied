import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

import {
  assertInstructionMarkdownEmitterValid,
  loadChecklistTurns,
  messagesFromChecklistYaml,
} from "./checklist-load-turns.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = path.join(here, "..", "fixtures", "instruction-contract-sample-checklist.yaml");

const legacyGoldenPath = path.join(
  here,
  "..",
  "testdata",
  "oracle",
  "instruction-contract-sample-legacy.golden.txt",
);

// [IMPL-TIED_MARKDOWN_CHECKLIST_EMIT] [IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
describe("T-MIPS-CHK checklist instruction-contract emission", () => {
  it("T-MIPS-CHK-00 default config byte-stable legacy on fixture", () => {
    const body = messagesFromChecklistYaml(fixture, {
      includeSubProcedures: true,
      instructionContractV1: false,
    })[0]!;
    assert.ok(body.includes("### Tasks"));
    assert.ok(body.includes("- echo $TIED_BASE_PATH"));
    assert.ok(!body.includes("```instruction-contract"));
    if (fs.existsSync(legacyGoldenPath)) {
      const golden = fs.readFileSync(legacyGoldenPath, "utf8");
      assert.equal(body, golden);
    } else {
      fs.mkdirSync(path.dirname(legacyGoldenPath), { recursive: true });
      fs.writeFileSync(legacyGoldenPath, body);
    }
  });

  it("T-MIPS-CHK-01 emits TASK-verify-base-path-1 and passes post-emit validator", () => {
    const turns = loadChecklistTurns(fixture, {
      includeSubProcedures: false,
      instructionContractV1: true,
    });
    const main = turns[0]!.parts[0] ?? "";
    assert.ok(main.includes("Content role: authority"));
    assert.ok(main.includes("id: TASK-verify-base-path-1"));
    assert.ok(main.includes("```instruction-contract"));
    assert.ok(main.includes("- Confirm tied_config_get_base_path"));
    assertInstructionMarkdownEmitterValid(main, fixture, "verify-base-path");
  });

  it("T-MIPS-CHK-03 fail closed on invalid emitter markdown", () => {
    assert.throws(() => {
      assertInstructionMarkdownEmitterValid(
        "### Tasks\n\n```bash\necho bad\n```",
        fixture,
        "x",
      );
    });
  });

  it("T-MIPS-CHK-04 formatSubProcedure unchanged with flag on", () => {
    const withFlag = loadChecklistTurns(fixture, {
      includeSubProcedures: true,
      instructionContractV1: true,
    });
    const noFlag = loadChecklistTurns(fixture, {
      includeSubProcedures: true,
      instructionContractV1: false,
    });
    const subOn = withFlag.find((t) => t.stepStub === "sub-legacy-shell")?.parts[0] ?? "";
    const subOff = noFlag.find((t) => t.stepStub === "sub-legacy-shell")?.parts[0] ?? "";
    assert.equal(subOn, subOff);
    assert.ok(subOn.includes("- echo sub-stub"));
    assert.ok(!subOn.includes("```instruction-contract"));
  });
});