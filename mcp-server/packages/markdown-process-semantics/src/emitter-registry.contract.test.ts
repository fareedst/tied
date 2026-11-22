import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { EMITTER_REGISTRY, getEmitterById } from "./emitter-registry.js";

// [IMPL-TIED_MARKDOWN_EMITTER_REGISTRY] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
describe("T-MIPS-REG-01 emitter registry", () => {
  it("lists checklist-load-turns with instruction-contract.v1", () => {
    const entry = getEmitterById("checklist-load-turns");
    assert.ok(entry);
    assert.equal(entry.contract_version, "instruction-contract.v1");
    assert.equal(entry.validator_mode, "emitter");
    assert.ok(EMITTER_REGISTRY.some((e) => e.id === "checklist-load-turns"));
  });
});