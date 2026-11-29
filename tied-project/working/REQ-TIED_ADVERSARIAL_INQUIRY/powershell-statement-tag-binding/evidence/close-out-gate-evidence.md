# close_out gate — powershell-statement-tag-binding

**date:** 2026-11-29  
**depth_tier:** minimal · **gate_policy:** advisory

| Check | Result |
| --- | --- |
| `tied_checklist_gate_validate` (`phase: close_out`, sub-scope tracker) | `allowed: true` |
| `run-close-out-gates.mjs` merged (parent REQ envelope) | `gate_allowed: true`, `envelope_ok: false`, **11 blocking gaps** |
| Gate receipt (parent) | `tied-bundle/working/REQ-TIED_ADVERSARIAL_INQUIRY/gates/close_out-2026-11-29T05-00-36-109Z.json` |

## Completion signals

| Signal | Status |
| --- | --- |
| **Machine close-out** | **fail** — parent `request-evidence-envelope.v1.json` blocking gaps (stale adversarial artifacts on REQ-TIED_ADVERSARIAL_INQUIRY) |
| **Process contract** | **partial** — sub-scope tracker build steps complete; parent envelope not reconciled |
| **Adherence ledger** | reconcile ok (process_grade B; `evidence_stale` warn) |

**Traceable commit:** **skipped** per unified envelope blocking ([close-out skill]).