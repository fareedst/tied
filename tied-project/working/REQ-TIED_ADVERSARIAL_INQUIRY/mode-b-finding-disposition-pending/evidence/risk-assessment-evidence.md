# risk-assessment — finding disposition

**depth_tier:** `integrated` · **gate_policy:** `advisory`

| Choice | Ladder | Reversible? |
| --- | --- | --- |
| B2 disposition tool | Costly — new MCP contract + ledger schema line kind | Reversible with LEAP if B1 added later |
| Bulk informational mode | Costly — could waive reliability if snapshot lax | Gate with T7 negative test |
| Skip activation_patch in tool output | Costly — clients stuck in hash mismatch | T3/T6 require patch or collect guidance |

**Costly choice surfaced:** Bulk disposition must validate gate/obligation snapshot; sponsor_ref required for `waived` under strict (documented; defer strict path if out of scope).