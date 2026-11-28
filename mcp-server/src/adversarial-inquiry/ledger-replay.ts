// [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION] [IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT]
// [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]
// How: derive effective finding lifecycle from append-only finding + disposition JSONL lines.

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
  for (const line of ledgerText.split("\n").filter(Boolean)) {
    try {
      const record = JSON.parse(line) as Record<string, unknown>;
      const kind = identityValue(record.kind);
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
    } catch {
      // skip malformed lines
    }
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