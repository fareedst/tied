import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";

import { parseDryRunConfig } from "./dry-run-config.js";

// [IMPL-TIED_MARKDOWN_CHECKLIST_EMIT] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
describe("T-MIPS-CHK-02 dry-run config instruction-contract-v1", () => {
  it("parses --instruction-contract-v1 like non-compact-html (explicit opt-in)", () => {
    const ws = fs.mkdtempSync(path.join(os.tmpdir(), "mips-dryrun-"));
    const off = parseDryRunConfig(ws, ["--dry-run", "--", "hello"]);
    assert.equal(off.instructionContractV1, false);

    const on = parseDryRunConfig(ws, [
      "--dry-run",
      "--instruction-contract-v1",
      "--",
      "hello",
    ]);
    assert.equal(on.instructionContractV1, true);
  });
});