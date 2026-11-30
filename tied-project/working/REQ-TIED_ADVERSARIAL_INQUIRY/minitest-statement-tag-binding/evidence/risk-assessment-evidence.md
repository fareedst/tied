# risk-assessment

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**assurance_profile:** baseline-functional

| Decision | Ladder |
| --- | --- |
| Amend existing REQ vs new REQ | **Costly** — chosen amend-only |
| Mirror C# / PowerShell `tagBound` | Reversible |
| Bundle Go fix in P0 | **Reject** — defer |
| Client smoke deferred | **Costly** (client repo) |

**Counterexamples:** false `evidenceBinding` on untagged lines; wrong order fallback.

**Mitigation:** MT-T2, MT-T3; full `npm test`.