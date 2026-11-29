# pre_implementation gate — PowerShell Mode B (advisory)

**Tool:** `tied_checklist_gate_validate`  
**Phase:** `pre_implementation`  
**Date:** 2026-11-29

| Field | Value |
| --- | --- |
| **allowed** | `false` (expected at plan mode) |
| **blocking** | `true` |
| **depth** | `integrated` |

## Diagnostics

- `activation_pairing_incomplete`
- `integrated_depth_requires_pairing`
- `parent_child_inconsistent`
- `pending_required_step:gate-pseudocode-validation`
- `pending_required_step:sub-adversarial-inquiry-pass`
- `sub_stub_pending`
- `sub_stub_pending_while_parent_completed`

## Interpretation

Integrated depth requires inquiry activation artifacts and completed build-phase steps; plan-only completion of translate through test-strategy is insufficient. Do not hand-edit gate receipts. Proceed with `@build-plan` and LEAP pseudo-code before expecting `allowed: true`.