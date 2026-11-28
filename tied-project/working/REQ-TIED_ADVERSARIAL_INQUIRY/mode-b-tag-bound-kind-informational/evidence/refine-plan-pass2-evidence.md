# refine-plan pass 2 — Option C informational

**Date:** 2026-11-28  
**Input:** [../PLAN.md](../PLAN.md)

## Refinements

- Verdict contract table (`informational` listed but not blocking).
- Informational message string v1.
- [pseudo-code-draft.md](../pseudo-code-draft.md) for `IS_TAG_BOUND_POLARITY_CONTRADICTION` + amend `COMPARE_DIRECTION_TAG_BOUND_KIND_CLASS`.
- Client witness taxonomy for 19 residual ParsePayload rows.
- **K2** migration plan (kind-class test → informational expectation).
- test-strategy smoke args → local `evidence/client-smoke-args.json`.

## Gate

Re-run `tied_checklist_gate_validate` `pre_implementation`: `allowed: false` (integrated pairing) — expected. See [refine-plan-gate-evidence.md](refine-plan-gate-evidence.md).

**Do next:** `@build-plan`