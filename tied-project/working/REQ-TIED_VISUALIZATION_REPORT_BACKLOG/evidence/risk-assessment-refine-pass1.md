# Risk assessment — refine pass 1

**Request:** `REQ-TIED_VISUALIZATION_REPORT_BACKLOG`  
**depth_tier:** `minimal` · **gate_policy:** `advisory`

| Id | Risk | Likelihood | Impact | Mitigation | Ladder |
| --- | --- | --- | --- | --- | --- |
| R1 | Backlog `shipped` without resolvable `evidence_path` | Medium | Medium | Validator TS-2; `regenerable:` prefix convention | Reversible |
| R2 | Readers treat CATALOG/backlog as `tied_verify` outcome | Medium | High | `proof_note` column; reuse EDPC claim-class language | Reversible |
| R3 | P1 scope expands to full workflow reference catalog | Medium | Medium | Coverage matrix + explicit P1 id list (B1,D1,I2,I3 only) | Reversible |
| R4 | Validator breaks when markdown table format drifts | Low | Medium | Frozen column header in PLAN §4 | Reversible |
| R5 | Duplicate polyglot viz docs vs multi-language guide | Low | Low | P3 rows only; link `REQ-TIED_MULTI_LANGUAGE_CLIENT` | Reversible |
| R6 | Non-TIED CATALOG link patch seen as token mint | Low | Low | Catalog T4 rule unchanged | Reversible |

**Costly choices accepted:** Mint REQ (R2 traceability); bounded P1 (R3).