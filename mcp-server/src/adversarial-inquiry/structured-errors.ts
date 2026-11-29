// [IMPL-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: STRUCTURED_INQUIRY_ERROR — stable codes and diagnostics for ledger/adapter boundaries.

export type AdversarialInquiryDiagnostic = {
  code: string;
  message: string;
  file?: string;
  line?: number;
  phase?: string;
  ledgerLine?: number;
};

export class AdversarialInquiryError extends Error {
  readonly code: string;
  readonly diagnostics: AdversarialInquiryDiagnostic[];

  constructor(code: string, message: string, diagnostics: AdversarialInquiryDiagnostic[] = []) {
    super(message);
    this.name = "AdversarialInquiryError";
    this.code = code;
    this.diagnostics = diagnostics;
  }
}

export function unknownLedgerLineKind(kind: unknown, ledgerLine: number): AdversarialInquiryError {
  const code = `unknown_ledger_line_kind:${String(kind)}`;
  return new AdversarialInquiryError(code, code, [
    { code, message: `Unknown ledger line kind: ${String(kind)}`, ledgerLine },
  ]);
}

export function malformedLedgerLine(ledgerLine: number, detail?: string): AdversarialInquiryError {
  const code = "malformed_ledger_line";
  return new AdversarialInquiryError(code, `Malformed ledger JSONL at line ${ledgerLine}.${detail ? ` ${detail}` : ""}`, [
    { code, message: `Malformed ledger JSONL at line ${ledgerLine}`, ledgerLine },
  ]);
}