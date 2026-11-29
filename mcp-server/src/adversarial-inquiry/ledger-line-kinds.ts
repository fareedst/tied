// [IMPL-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: LEDGER_LINE_KINDS — shared JSONL kind contract for append ingest and lifecycle replay.

import { malformedLedgerLine, unknownLedgerLineKind } from "./structured-errors.js";

export const KNOWN_LEDGER_LINE_KINDS = ["finding", "duplicate_link", "disposition"] as const;

export type KnownLedgerLineKind = (typeof KNOWN_LEDGER_LINE_KINDS)[number];

function isKnownKind(kind: string): kind is KnownLedgerLineKind {
  return (KNOWN_LEDGER_LINE_KINDS as readonly string[]).includes(kind);
}

export function assertKnownLedgerLineKind(
  parsed: Record<string, unknown>,
  ledgerLine: number,
): void {
  const kind = parsed.kind;
  if (kind === undefined) return;
  if (typeof kind !== "string" || !isKnownKind(kind)) {
    throw unknownLedgerLineKind(kind, ledgerLine);
  }
}

export function parseLedgerJsonlLine(lineText: string, ledgerLine: number): Record<string, unknown> {
  try {
    const parsed = JSON.parse(lineText) as unknown;
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw malformedLedgerLine(ledgerLine, "Expected a JSON object.");
    }
    return parsed as Record<string, unknown>;
  } catch (error) {
    if (error instanceof Error && error.name === "AdversarialInquiryError") throw error;
    throw malformedLedgerLine(ledgerLine);
  }
}