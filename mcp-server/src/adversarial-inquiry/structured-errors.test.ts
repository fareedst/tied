// [REQ-TIED_ADVERSARIAL_INQUIRY]
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { unknownLedgerLineKind } from "./structured-errors.js";

describe("structured-errors", () => {
  it("T-ERR-01: unknown ledger kind uses structured code and ledgerLine", () => {
    const err = unknownLedgerLineKind("future_kind", 3);
    assert.equal(err.code, "unknown_ledger_line_kind:future_kind");
    assert.equal(err.diagnostics[0]?.ledgerLine, 3);
    assert.equal(err.message, "unknown_ledger_line_kind:future_kind");
  });
});