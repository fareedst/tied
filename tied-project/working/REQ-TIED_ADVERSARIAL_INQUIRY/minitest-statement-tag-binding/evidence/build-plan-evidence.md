# build-plan evidence

**Date:** 2026-11-29

## Code

| Path | Change |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/minitest-adapter.ts` | `tagBound`, `orderFromStatementId`, `evidenceBinding: statement_tag` |
| `mcp-server/src/adversarial-inquiry/minitest-adapter.test.ts` | MT-T1..MT-T4 |

## LEAP

- `tied-project/implementation-decisions/IMPL-TIED_ADVERSARIAL_INQUIRY-pseudocode.md` step 5
- `docs/adversarial-inquiry-adoption.md` Ruby Minitest section
- `tied-project/citdp/CITDP-Minitest-Statement-Tag-Binding.yaml` promoted from working
- `tied-project/vocab/fidelity-research.md` Minitest row

## Verification

```text
npm test -- --test-name-pattern=PARSE_MINITEST
# MT-T1..MT-T4 pass (10 tests in suite)
npx tsc -b
tied_validate_consistency → ok: true
```

**MT-T5:** skipped (no Ruby orchestrator fixture; optional per test-strategy).

**Pre_implementation gate:** advisory minimal (refine complete before build).

**Close-out:** traceable commit deferred unless sponsor requests.