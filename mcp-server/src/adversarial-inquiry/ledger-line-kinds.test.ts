// [REQ-TIED_ADVERSARIAL_INQUIRY]
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  assertKnownLedgerLineKind,
  KNOWN_LEDGER_LINE_KINDS,
  parseLedgerJsonlLine,
} from "./ledger-line-kinds.js";
import { AdversarialInquiryError } from "./structured-errors.js";

describe("ledger-line-kinds", () => {
  it("T-LEDGER-01: exports sanctioned kind list", () => {
    assert.deepEqual([...KNOWN_LEDGER_LINE_KINDS], ["finding", "duplicate_link", "disposition"]);
  });

  it("T-LEDGER-02: rejects unknown kind on replay path", () => {
    assert.throws(
      () => assertKnownLedgerLineKind({ kind: "future_kind" }, 2),
      (error: unknown) => {
        assert.ok(error instanceof AdversarialInquiryError);
        assert.match((error as AdversarialInquiryError).code, /unknown_ledger_line_kind/u);
        return true;
      },
    );
  });

  it("T-LEDGER-05: malformed JSONL fails with malformed_ledger_line", () => {
    assert.throws(
      () => parseLedgerJsonlLine("{not-json", 4),
      (error: unknown) => {
        assert.ok(error instanceof AdversarialInquiryError);
        assert.equal((error as AdversarialInquiryError).code, "malformed_ledger_line");
        assert.equal((error as AdversarialInquiryError).diagnostics[0]?.ledgerLine, 4);
        return true;
      },
    );
  });
});