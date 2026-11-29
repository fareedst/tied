# build-plan evidence

**Date:** 2026-11-29

## Code

| Path | Change |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/powershell-evidence-adapter.ts` | `tagBound`, `orderFromStatementId`, `evidenceBinding: statement_tag` |
| `mcp-server/src/adversarial-inquiry/powershell-evidence-adapter.test.ts` | PS-T1..PS-T4 |
| `mcp-server/src/adversarial-inquiry/powershell-project-orchestrator.test.ts` | PS-T5 on O1 |

## LEAP

- `tied-project/implementation-decisions/IMPL-TIED_ADVERSARIAL_INQUIRY-pseudocode.md` step 5
- `docs/adversarial-inquiry-adoption.md` PowerShell section
- `tied-project/citdp/CITDP-PowerShell-Statement-Tag-Binding.yaml` promoted from working

## Verification

```text
node --import tsx --test src/adversarial-inquiry/powershell-evidence-adapter.test.ts src/adversarial-inquiry/powershell-project-orchestrator.test.ts
# 14 pass
npx tsc -b
tied_validate_consistency → ok: true
```

**Pre_implementation gate:** `allowed: false` (minimal advisory; sub-adversarial N/A on disk).

**Close-out:** deferred (minimal slice; sponsor commit optional).