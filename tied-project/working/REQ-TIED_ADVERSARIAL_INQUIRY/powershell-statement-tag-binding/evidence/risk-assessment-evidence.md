# risk-assessment

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**assurance_profile:** baseline-functional

| Decision | Ladder |
| --- | --- |
| Amend existing REQ vs new REQ | **Costly** — chosen amend-only |
| Mirror C# `tagBound` | Reversible |
| Client smoke deferred | **Costly** (client repo) |

**Counterexamples:** false `evidenceBinding` on untagged lines; wrong order fallback.

**Mitigation:** PS-T2, PS-T3; full `npm test`.