# risk-assessment — pass 2

**depth_tier:** `integrated`  
**gate_policy:** `advisory`

| Decision | Ladder |
| --- | --- |
| Amend J2/J4 test expectations | **Costly** — v1 hybrid docs superseded |
| Tagged sidecar omission | **Costly** — behavior change for mixed pseudo |
| Client smoke deferred | Reversible |

**Counterexamples:** Sidecar with accidental `S-99` in prose suppresses all `statement-N` — mitigated by `S-\d{2}` grammar only on binding lines.

**Mitigation:** J6 regression; J7 witness-shaped fixture; adoption operator note.