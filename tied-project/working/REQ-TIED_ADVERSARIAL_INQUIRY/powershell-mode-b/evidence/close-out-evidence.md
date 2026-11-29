# Close-out evidence — PowerShell Mode B store amendment

**date:** 2026-11-29  
**prompt_type:** close-out

## Completion signals

| Signal | Status |
| --- | --- |
| Machine | `npm test` pass (build-plan); `tied_validate_consistency` ok |
| Process | Integrated machine **`close_out` not claimed** — `activation_pairing_incomplete`, `sub-adversarial-inquiry-pass` pending, envelope gaps |
| Ledger | **Commit deferred** — unified `close_out` gate `allowed: false` |

## Scope delivered

Store ships PowerShell Mode B adapter so linked clients on rebuilt MCP can pass `tests/*.ps1` as `test_path` once client IMPL specs and `# S-nn` tags are in place.

## Gate diagnostics (`close_out`)

- `activation_pairing_incomplete`
- `integrated_depth_requires_pairing`
- `missing_completion_activation`
- `missing_pseudocode_gate_history`
- `pending_required_step:sub-adversarial-inquiry-pass`
- `psa_missing:IMPL-TIED_ADVERSARIAL_INQUIRY`
- `pseudocode_analysis_incomplete`
- `sub_stub_pending`
- `tracker_sparse`
- `request-evidence-envelope.v1.json:gaps` (no envelope on disk)

## Deferred

- Client slice 6: `REQ-LARGE_PAYLOAD_FETCH` full Mode B runs
- Integrated verification / activation pairing
- Traceable git commit (blocked by gate policy; see `proposed-commit-message.txt`)

## Upstream feedback

- Client receipt: `fb-mx18czdl-emetjv`
- Store inbox: `fb-mx18czds-5rcq0q` (`tied-project/feedback.yaml`)

## Hygiene

`evidence/git-hygiene-receipt-2026-11-29.md` (apply: false)

## Excluded drift

Unrelated modified files in working tree (other REQ waves, fixture provenance drift, client feedback inbox bulk) — not in powershell staging map.