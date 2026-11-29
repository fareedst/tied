// [IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT] [REQ-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]
// How: per-slug typed evidence contracts at integrated+ depth (witness fb-mx15i32b-ysqknd).

export type AdversarialDepth = "minimal" | "integrated" | "strict_candidate";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmpty(value: unknown): boolean {
  return typeof value === "string" ? value.trim().length > 0 : value !== undefined && value !== null;
}

export const SLUG_TYPED_EVIDENCE_CONTRACTS: Record<
  string,
  { requiredKinds: readonly string[]; filePathOnly?: boolean }
> = {
  "unit-test-red": { requiredKinds: ["command_evidence"] },
  "composition-integration": { requiredKinds: ["command_evidence"] },
  "independent-oracle": { requiredKinds: ["derivation_record"] },
  "negative-control": { requiredKinds: ["negative_control_record"] },
  "sync-tied-stack": { requiredKinds: ["reviewer_disposition"] },
  "traceable-commit": { requiredKinds: ["reviewer_disposition"] },
};

export function collectStructuredEvidenceRefs(step: Record<string, unknown>): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  const sources = [
    step.evidence_refs,
    step.evidence,
    isRecord(step.tracking) ? step.tracking.evidence_refs : undefined,
    isRecord(step.tracking) ? step.tracking.evidence : undefined,
  ];
  for (const source of sources) {
    if (!Array.isArray(source)) continue;
    for (const item of source) {
      if (isRecord(item)) out.push(item);
    }
  }
  return out;
}

function evidenceRefKind(ref: Record<string, unknown>): string {
  const kind = typeof ref.kind === "string" ? ref.kind.trim() : "";
  if (kind) return kind;
  if (typeof ref.path === "string" && ref.path.trim()) return "file_path";
  return "unknown";
}

function validateDerivationRecord(ref: Record<string, unknown>): boolean {
  if (ref.sidecar_not_read !== true) return false;
  if (!nonEmpty(ref.deriving_session_id)) return false;
  if (!Array.isArray(ref.req_ids) || ref.req_ids.length === 0) return false;
  if (!Array.isArray(ref.arch_ids) || ref.arch_ids.length === 0) return false;
  if (!Array.isArray(ref.derived_cases) || ref.derived_cases.length === 0) return false;
  for (const row of ref.derived_cases) {
    if (!isRecord(row) || !nonEmpty(row.expected)) return false;
  }
  if (
    nonEmpty(ref.implementing_session_id)
    && String(ref.deriving_session_id).trim() === String(ref.implementing_session_id).trim()
  ) {
    return false;
  }
  return true;
}

function validateNegativeControlRecord(ref: Record<string, unknown>): boolean {
  return nonEmpty(ref.detector_id)
    && nonEmpty(ref.control_input)
    && ref.must_fail === true
    && nonEmpty(ref.observed_result);
}

function validateReviewerDisposition(ref: Record<string, unknown>): boolean {
  return nonEmpty(ref.finding_id)
    && nonEmpty(ref.reviewer)
    && nonEmpty(ref.rationale)
    && nonEmpty(ref.accepted_risk_expires_at)
    && Number.isFinite(Date.parse(String(ref.accepted_risk_expires_at)));
}

function validateCommandEvidence(ref: Record<string, unknown>): boolean {
  if (ref.no_mutation_rationale && nonEmpty(ref.no_mutation_rationale)) return true;
  if (typeof ref.exit_code === "number") return true;
  if (nonEmpty(ref.manifest_ref)) return true;
  if (nonEmpty(ref.stdout_ref) && typeof ref.claimed_success === "boolean") return true;
  return false;
}

function refSatisfiesKind(ref: Record<string, unknown>, kind: string): boolean {
  if (evidenceRefKind(ref) !== kind) return false;
  switch (kind) {
    case "derivation_record":
      return validateDerivationRecord(ref);
    case "negative_control_record":
      return validateNegativeControlRecord(ref);
    case "reviewer_disposition":
      return validateReviewerDisposition(ref);
    case "command_evidence":
      return validateCommandEvidence(ref);
    case "file_path":
      return nonEmpty(ref.path);
    default:
      return false;
  }
}

function stepHasOnlyFilePathEvidence(step: Record<string, unknown>): boolean {
  const refs = collectStructuredEvidenceRefs(step);
  if (refs.length === 0) {
    const legacy = [
      step.evidence_refs,
      step.evidence,
      isRecord(step.tracking) ? step.tracking.evidence_refs : undefined,
    ];
    for (const source of legacy) {
      if (Array.isArray(source) && source.some((item) => typeof item === "string" && item.trim())) {
        return true;
      }
    }
    return false;
  }
  return refs.every((ref) => evidenceRefKind(ref) === "file_path");
}

// [IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT] — How: VALIDATE_TYPED_STEP_EVIDENCE per slug contract.
export function validateTypedStepEvidence(input: {
  tracker: unknown;
  depth: AdversarialDepth;
  disposition: (step: Record<string, unknown>) => string | undefined;
}): { diagnostics: string[]; advisoryDiagnostics: string[] } {
  const diagnostics: string[] = [];
  const advisoryDiagnostics: string[] = [];
  if (input.depth !== "integrated" && input.depth !== "strict_candidate") {
    return { diagnostics, advisoryDiagnostics };
  }
  if (!isRecord(input.tracker)) return { diagnostics, advisoryDiagnostics };
  const steps = Array.isArray(input.tracker.steps)
    ? input.tracker.steps.filter(isRecord)
    : [];
  const sub = Array.isArray(input.tracker.sub_procedures)
    ? input.tracker.sub_procedures.filter(isRecord)
    : [];
  const allSteps = [...steps, ...sub];
  for (const step of allSteps) {
    const slug = typeof step.slug === "string" ? step.slug.trim() : "";
    if (!slug) continue;
    const disp = input.disposition(step);
    if (disp !== "completed") continue;
    const contract = SLUG_TYPED_EVIDENCE_CONTRACTS[slug];
    if (!contract) {
      continue;
    }
    const refs = collectStructuredEvidenceRefs(step);
    if (stepHasOnlyFilePathEvidence(step) && refs.length === 0) {
      for (const kind of contract.requiredKinds) {
        advisoryDiagnostics.push(`missing_typed_evidence:${slug}:${kind}`);
      }
      continue;
    }
    for (const kind of contract.requiredKinds) {
      const satisfied = refs.some((ref) => refSatisfiesKind(ref, kind));
      if (!satisfied) {
        advisoryDiagnostics.push(`missing_typed_evidence:${slug}:${kind}`);
      }
    }
    if (contract.requiredKinds.includes("derivation_record")) {
      const bad = refs.find(
        (ref) => evidenceRefKind(ref) === "derivation_record"
          && !validateDerivationRecord(ref),
      );
      if (bad) advisoryDiagnostics.push(`invalid_derivation_record:${slug}`);
    }
  }
  return {
    diagnostics,
    advisoryDiagnostics: [...new Set(advisoryDiagnostics)],
  };
}