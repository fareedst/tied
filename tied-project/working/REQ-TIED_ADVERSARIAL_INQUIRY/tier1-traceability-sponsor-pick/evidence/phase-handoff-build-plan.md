---
in_progress: false
build_complete: true
build_date: "2026-11-27"
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
sub_scope: tier1-traceability-sponsor-pick
prompt_type: build-plan
plan_phase: pre-implementation
handoff_from: refine-plan
date: "2026-11-27"
---

# Phase handoff — build-plan (Tier 1 traceability)

## Invoke

```
@build-plan
```

Attach:

- `@tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tier1-traceability-sponsor-pick/PLAN.md`
- `@tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tier1-traceability-sponsor-pick/evidence/session-handoff.md`
- `@tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tier1-traceability-sponsor-pick/test-strategy.md`

## Build slices (ordered)

| # | Slug | Outcome |
| --- | --- | --- |
| 1 | `slice-1-req-tied-setup-ids` | 25× `criterion_id` in `requirements/REQ-TIED_SETUP.yaml` |
| 2 | `slice-2-impl-envelope-index` | `essence_pseudocode_path` on `IMPL-REQUEST_EVIDENCE_ENVELOPE` |
| 3 | `slice-3-mode-b-rerun` | 4 runs `ok: true`; `wave1-rerun-evidence.md` |
| 4 | `slice-4-regression` | tests + `tied_validate_consistency` |
| 5 | `ledger-update` | `TS-AI-105`…`108` addressed |

## Inputs (Mode B)

Reuse dogfood Wave 1 JSON:

- `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/evidence/wave1/mod-yaml-loader-mode-b-input.json`
- `…/mod-yaml-canonicalizer-mode-b-input.json`
- `…/mod-consistency-validate-mode-b-input.json`
- `…/mod-envelope-mode-b-input.json`

## Gate at build start

Re-run advisory `tied_checklist_gate_validate` `phase: pre_implementation` if tracker/CITDP changed since refine.

## Success criteria

`SC-T1-SP-01` … `SC-T1-SP-04` in [test-strategy.md](../test-strategy.md).

## Forbidden

- Orchestrator bypass; `tied-bundle/` REQ edits; Tier 2–3 sponsor_pick without new PLAN