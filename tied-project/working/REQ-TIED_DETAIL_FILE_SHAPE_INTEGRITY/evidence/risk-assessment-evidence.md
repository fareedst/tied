# risk-assessment — REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY

**date:** 2026-11-29  
**depth_tier:** minimal  
**gate_policy:** advisory

## Consequence ladder

| Choice | Reversible? | Notes |
| --- | --- | --- |
| Fail-closed on mutate vs silent peel | Costly for agents mid-session | Prefer fail-closed per sponsor refine lock |
| Store 229-file repair in one commit | Costly | Needs dry-run review + scoped commit |
| Default `user_report` for missing observation_kind | Reversible | Kaizen metadata; covered in b-shape-3 |

## Costly choices (open for sponsor at build)

| Item | Default recommendation |
| --- | --- |
| Repair applies to IMPL pseudo sidecars | No — YAML detail only in v1 |
| Auto-repair on read | No — explicit repair command only |

**sub-adversarial-inquiry-pass:** not_applicable (minimal depth, tooling REQ)