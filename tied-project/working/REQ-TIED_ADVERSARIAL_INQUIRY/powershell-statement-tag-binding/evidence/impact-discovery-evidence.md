# impact-discovery

## Files (build-plan)

| Path | Change |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/powershell-evidence-adapter.ts` | `pushObservation`: import `orderFromStatementId`; `tagBound`; `evidenceBinding` |
| `mcp-server/src/adversarial-inquiry/powershell-evidence-adapter.test.ts` | PS-T1..PS-T4 |
| `mcp-server/src/adversarial-inquiry/powershell-project-orchestrator.test.ts` | optional PS-T5 |
| `tied-project/implementation-decisions/IMPL-TIED_ADVERSARIAL_INQUIRY-pseudocode.md` | PARSE_POWERSHELL_TEST_EVIDENCE steps 5–6 |
| `docs/adversarial-inquiry-adoption.md` | PowerShell tag-bound note |

## Unchanged

- `core.ts`, `csharp-evidence-adapter.ts`, `statement-tag-binding.ts` (except existing export use)

## Upstream dependency

[`powershell-mode-b`](../powershell-mode-b/PLAN.md) adapter + tag resolution (H2).