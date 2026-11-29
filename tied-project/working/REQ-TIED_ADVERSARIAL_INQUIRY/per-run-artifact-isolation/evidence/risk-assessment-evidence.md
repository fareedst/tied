# risk-assessment

**depth_tier:** `integrated`  
**gate_policy:** `advisory`

| Choice | Ladder |
| --- | --- |
| Nested `phase/run` layout | Reversible — extends Slice P |
| Legacy phase-only when `run_id` omitted | Reversible — brownfield compat |
| Require `run_id` always | **Costly** — rejected v1 |
| Flat `run-*` at inquiry root | **Costly** — rejected (pairing rewrite) |

**Counterexamples in CITDP:** overwrite on re-run; collector reading wrong directory; pairing rejecting nested paths.