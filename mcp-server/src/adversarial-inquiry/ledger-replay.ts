// [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION] [IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT]
// [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]
// How: derive effective finding lifecycle from append-only finding + disposition JSONL lines.

import { assertKnownLedgerLineKind, parseLedgerJsonlLine } from "./ledger-line-kinds.js";

export const RESOLVED_LIFECYCLES = new Set(["accepted", "resolved", "waived"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function identityValue(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return undefined;
}

// [IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT] — How: REPLAY_EFFECTIVE_FINDING_LIFECYCLE pseudo-code.
export function replayEffectiveFindingLifecycles(ledgerText: string): Map<string, string> {
  const lifecycleById = new Map<string, string>();
  const lines = ledgerText.split("\n").filter(Boolean);
  for (const [index, line] of lines.entries()) {
    const ledgerLine = index + 1;
    const record = parseLedgerJsonlLine(line, ledgerLine);
    assertKnownLedgerLineKind(record, ledgerLine);
    const kind = identityValue(record.kind);
    if (kind === "duplicate_link") continue;
    if (kind === "finding" && isRecord(record.finding)) {
      const id = identityValue(record.finding.id);
      const lifecycle = identityValue(record.finding.lifecycle) ?? "observed";
      if (id) lifecycleById.set(id, lifecycle);
      continue;
    }
    if (kind === "disposition") {
      const targetId = identityValue(record.target_finding_id);
      const toLifecycle = identityValue(record.to_lifecycle);
      if (targetId && toLifecycle) lifecycleById.set(targetId, toLifecycle);
      continue;
    }
    const finding = isRecord(record.finding) ? record.finding : record;
    const legacyId = identityValue(finding.id);
    const legacyLifecycle = identityValue(finding.lifecycle) ?? "observed";
    if (legacyId) lifecycleById.set(legacyId, legacyLifecycle);
  }
  return lifecycleById;
}

export function hasUnresolvedObservedLifecycles(ledgerText: string): boolean {
  const lifecycleById = replayEffectiveFindingLifecycles(ledgerText);
  for (const lifecycle of lifecycleById.values()) {
    if (lifecycle === "observed") return true;
  }
  return false;
}

export function collectObservedFindingIds(ledgerText: string): string[] {
  const lifecycleById = replayEffectiveFindingLifecycles(ledgerText);
  return [...lifecycleById.entries()]
    .filter(([, lifecycle]) => lifecycle === "observed")
    .map(([id]) => id)
    .sort();
}

function findingRowIsInformational(finding: Record<string, unknown>): boolean {
  const kind = identityValue(finding.kind);
  if (kind === "informational") return true;
  const proofBoundary = identityValue(finding.proofBoundary);
  if (proofBoundary === "tag_bound_semantic") return true;
  return false;
}

function observedFindingRecords(ledgerText: string): Map<string, Record<string, unknown>> {
  const byId = new Map<string, Record<string, unknown>>();
  const lines = ledgerText.split("\n").filter(Boolean);
  for (const [index, line] of lines.entries()) {
    const record = parseLedgerJsonlLine(line, index + 1);
    assertKnownLedgerLineKind(record, index + 1);
    const kind = identityValue(record.kind);
    if (kind !== "finding" || !isRecord(record.finding)) continue;
    const id = identityValue(record.finding.id);
    if (!id) continue;
    byId.set(id, record.finding);
  }
  const effective = replayEffectiveFindingLifecycles(ledgerText);
  const observed = new Map<string, Record<string, unknown>>();
  for (const [id, lifecycle] of effective.entries()) {
    if (lifecycle !== "observed") continue;
    const row = byId.get(id);
    if (row) observed.set(id, row);
  }
  return observed;
}

// [REQ-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT] — How: bulk informational_observed only.
export function collectObservedInformationalFindingIds(ledgerText: string): string[] {
  const observed = observedFindingRecords(ledgerText);
  return [...observed.entries()]
    .filter(([, finding]) => findingRowIsInformational(finding))
    .map(([id]) => id)
    .sort();
}

export function hasObservedNonInformationalFindings(ledgerText: string): boolean {
  const observed = observedFindingRecords(ledgerText);
  for (const finding of observed.values()) {
    if (!findingRowIsInformational(finding)) return true;
  }
  return false;
}

// [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION] [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION]
// How: latest disposition accepted_risk_expires_at per finding drives expiry advisory.
export function hasExpiredAcceptedRiskDispositions(
  ledgerText: string,
  now: Date = new Date(),
): boolean {
  const effective = replayEffectiveFindingLifecycles(ledgerText);
  const latestExpiresAt = new Map<string, string>();
  const lines = ledgerText.split("\n").filter(Boolean);
  for (const line of lines) {
    let record: Record<string, unknown>;
    try {
      record = parseLedgerJsonlLine(line, 0) as Record<string, unknown>;
    } catch {
      continue;
    }
    if (identityValue(record.kind) !== "disposition") continue;
    const targetId = identityValue(record.target_finding_id);
    const expiresAt = identityValue(record.accepted_risk_expires_at);
    if (targetId && expiresAt) latestExpiresAt.set(targetId, expiresAt);
  }
  const nowMs = now.getTime();
  for (const [findingId, lifecycle] of effective.entries()) {
    if (lifecycle !== "accepted") continue;
    const expiresAt = latestExpiresAt.get(findingId);
    if (!expiresAt) continue;
    const parsed = Date.parse(expiresAt);
    if (Number.isFinite(parsed) && parsed < nowMs) return true;
  }
  return false;
}