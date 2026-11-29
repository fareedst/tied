# close_out gate — PowerShell Mode B (integrated)

**Tool:** `tied_checklist_gate_validate`  
**Phase:** `close_out`  
**Date:** 2026-11-29

| Field | Value |
| --- | --- |
| **allowed** | `false` |
| **blocking** | `true` |
| **depth** | `integrated` |

## Diagnostics (summary)

`activation_pairing_incomplete`, `integrated_depth_requires_pairing`, `missing_completion_activation`, `missing_pseudocode_gate_history`, `pending_required_step:sub-adversarial-inquiry-pass`, `psa_missing:IMPL-TIED_ADVERSARIAL_INQUIRY`, `pseudocode_analysis_incomplete`, `sub_stub_pending`, `tracker_sparse`, envelope gaps (no `request-evidence-envelope.v1.json` under sub-scope).

## Effect

Close-out **incomplete** for integrated checklist claims. Store product changes remain uncommitted until sponsor requests traceable commit with scoped staging or integrated gates are satisfied.