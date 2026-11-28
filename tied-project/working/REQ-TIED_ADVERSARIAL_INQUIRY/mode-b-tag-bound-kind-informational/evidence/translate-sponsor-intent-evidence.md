# translate-sponsor-intent — Option C informational

**Feedback:** `fb-mx0p37mi-lzy37z` · sponsor chat 2026-11-28 (Option **C** over A/B for residual kind rows)

**Resolved intent:**

- **Option C:** Tag-bound direction-A **kind** mismatches → **informational** findings (`tag_bound_semantic`), listed but **not** verdict-driving.
- **Contradiction guard:** **Polarity value heuristic** — keep **reliability** for true contradictions (success assert on failure statement; throws on behavior statement).
- **Reject A:** Do not put `[behavior, failure]` kind sets on spec rows (spec must not describe test tooling).
- **Reject blocking kind mismatch** from [kind-class PLAN](../mode-b-fidelity-tag-kind-class/PLAN.md) for tag-bound A.
- Kind **match** satisfaction (skip value/order) unchanged from kind-class.
- Token: **amend** [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] only.
- **No** client edits; store `core.ts` + types only.