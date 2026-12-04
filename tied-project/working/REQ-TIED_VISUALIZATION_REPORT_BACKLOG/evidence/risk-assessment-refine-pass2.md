# Risk assessment — refine pass 2

**Request:** `REQ-TIED_VISUALIZATION_REPORT_BACKLOG`  
**depth_tier:** `minimal` · **gate_policy:** `advisory`

Pass 2 adds: TIED tokens on disk, frozen **backlog document tiers**, and **client-development-index** insertion anchor.

| Id | Risk | Likelihood | Impact | Mitigation | Ladder |
| --- | --- | --- | --- | --- | --- |
| R1 | Backlog `shipped` without resolvable `evidence_path` | Medium | Medium | Validator TS-2; `regenerable:` prefix | Reversible |
| R2 | CATALOG/backlog read as verify outcome | Medium | High | `proof_note` column + EDPC claim classes | Reversible |
| R3 | P1 expands beyond B1/D1/I2/I3 | Medium | Medium | Frozen P1 id list in PLAN §5 | Reversible |
| R4 | Validator/table drift | Low | Medium | Frozen header row PLAN §4 | Reversible |
| R5 | Duplicate polyglot viz docs | Low | Low | P3 only; link multi-language guide | Reversible |
| R7 | Index bullet lost in long client-development-index | Low | Low | Named row after EDPC methodology (PLAN §3.1) | Reversible |

**Inherited from pass 1:** R6 non-TIED CATALOG patch discipline.