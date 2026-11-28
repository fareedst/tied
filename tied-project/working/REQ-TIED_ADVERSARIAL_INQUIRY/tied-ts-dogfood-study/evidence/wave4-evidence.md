# Wave 4 — Ledger rollup + adoption synthesis

**date:** 2026-11-27  
**sub_scope:** tied-ts-dogfood-study / wave-4  
**charter:** [test-strategy-wave4.md](../test-strategy-wave4.md)  
**run_id:** `tts-w4-rollup-2026-11-27`

## Preconditions

- `pre_implementation` gate — **allowed: true** (minimal)
- Waves 0–3 closed — [traceable-commit-evidence.md](traceable-commit-evidence.md)

## Deliverables

| Artifact | Path |
| --- | --- |
| Ledger study rollup | [TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md](../TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md) § Study wave rollup |
| Adoption operator section | [docs/adversarial-inquiry-adoption.md](../../../../docs/adversarial-inquiry-adoption.md) § Store TypeScript dogfood |
| Ledger rows | `TS-AI-004` (complete), `TS-AI-007` (Wave 4 batch) |

## Synthesis highlights

| Metric | Value |
| --- | --- |
| Inventory modules (YAML rows) | 17 |
| Mode B Pass A module runs (W0–W3) | 17 |
| Dispatch `ok: true` | 9 |
| Traceability blockers (confirmed) | 10 ledger rows |
| Product code changes | 0 |

## Success criteria

| ID | Result |
| --- | --- |
| W4-SC-01 | **pass** — ledger rollup + sponsor_pick table |
| W4-SC-02 | **pass** — adoption doc § store dogfood |
| W4-SC-03 | **pass** — this rollup |
| W4-SC-04 | **pass** — no product / project YAML edits |

## Verdict

**Wave 4 build complete.** Study operational waves documented; traceability remediation remains **sponsor_pick**. Scoped `@close-out` documented in [close-out-wave4-evidence.md](close-out-wave4-evidence.md).

## Machine verification

| Command | Result (2026-11-27) |
| --- | --- |
| `cd mcp-server && npm test` | **pass** |
| `cd mcp-server && npx tsc -b` | **pass** (implicit in test script build) |
| `tied_validate_consistency` | **pass** |