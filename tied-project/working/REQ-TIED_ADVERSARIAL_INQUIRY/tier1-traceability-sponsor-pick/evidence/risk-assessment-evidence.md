# risk-assessment — Tier 1 traceability sponsor_pick

| Field | Value |
| --- | --- |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **profile_depth** | `minimal` |
| **assurance_profile** | `baseline-functional` |

## Consequence ladder

| Choice | Class |
| --- | --- |
| REQ-TIED_SETUP criterion_id backfill (24 new ids) | **Costly** — wide YAML; requires lint + consistency |
| IMPL index sidecar path only | Reversible |
| Mode B re-run only | Reversible |

## Counterexamples

- Duplicate `criterion_id` values → orchestrator ambiguity
- Editing criterion text while adding ids → unintended REQ semantics change

## Falsification

- After LEAP, any of four modules still returns `INVALID_CANONICAL_RECORD` or `MISSING_BLOCK`