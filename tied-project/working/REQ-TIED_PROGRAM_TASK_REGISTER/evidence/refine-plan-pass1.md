# refine-plan pass 1 — REQ-TIED_PROGRAM_TASK_REGISTER

**Date:** 2026-11-29

## Deliverables

| Artifact | Path |
| --- | --- |
| PLAN | [`../PLAN.md`](../PLAN.md) |
| CITDP | [`../CITDP-REQ-TIED_PROGRAM_TASK_REGISTER.yaml`](../CITDP-REQ-TIED_PROGRAM_TASK_REGISTER.yaml) |
| Tracker | [`../checklist-tracker.yaml`](../checklist-tracker.yaml) |
| Test strategy | [`../test-strategy.md`](../test-strategy.md) |

## Refine deltas (vs add-feature plan)

1. **Checklist integration:** prefer new advisory sub-procedure **`sub-program-register-reconcile`** (called from `traceable-commit`) instead of only an inline bullet — mirrors `gitignore-close-out-hygiene`.
2. **Processes location:** `[PROC-PROGRAM_TASK_REGISTER]` only in `tied-bundle/docs/processes.md` (not `templates/processes.md`).
3. **Numbered build waves** in PLAN §7 and session-handoff checklist.
4. **Store dogfood** explicitly deferred from v1 satisfaction criteria.
5. **Bootstrap test markers** enumerated in test-strategy (T1–T8).

## RESOLVE summary

- Depth: **minimal**, gate_policy: **advisory**
- Lint extension: **deferred** (`REQ-TIED_PROJECT_LINT`)
- Witness: `fb-mx2cybzz-mktbjh` / `fb-mx2cyc06-sogdw9`

## Gate

| Field | Value |
| --- | --- |
| Phase | `pre_implementation` |
| **allowed** | **false** (advisory) — expected at refine before implementation steps |
| Receipt | [`../gates/pre_implementation-2026-11-29T22-02-50-817Z.json`](../gates/pre_implementation-2026-11-29T22-02-50-817Z.json) |
| Diagnostics | `pending_required_step: sub-adversarial-inquiry-pass`; `sub_stub_pending`; minimal depth — disposition N/A for inquiry at build-plan |

Build-plan should disposition checklist subs and re-run gate before RED tests.