# Test strategy — Wave 4 (ledger rollup + adoption synthesis)

**Parent:** [test-strategy.md](test-strategy.md) · **Ledger:** [TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md](TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md)

## Wave 4 charter

| Field | Value |
| --- | --- |
| **Deliverable** | Study-wide rollup in ledger; adoption doc dogfood operator section |
| **Mode** | Documentation / synthesis (no new Mode B runs) |
| **Remediation** | None — ledger-first backlog unchanged |
| **run_id** | `tts-w4-rollup-2026-11-27` |

## Procedure

1. Aggregate Waves 0–3 evidence into ledger **Study wave rollup** section.
2. Publish sponsor-facing triage in [docs/adversarial-inquiry-adoption.md](../../../docs/adversarial-inquiry-adoption.md) (§JS/TS store dogfood).
3. Mark `TS-AI-004` adoption row complete; append `TS-AI-007` Wave 4 batch row.
4. `tied_validate_consistency` + study verification battery per parent test strategy.

## Success criteria

| ID | Criterion |
| --- | --- |
| W4-SC-01 | Ledger contains study rollup + `sponsor_pick` backlog table |
| W4-SC-02 | Adoption doc links ledger, inventory, wave evidence |
| W4-SC-03 | `wave4-evidence.md` documents verification commands |
| W4-SC-04 | No product or REQ/IMPL YAML mutations |