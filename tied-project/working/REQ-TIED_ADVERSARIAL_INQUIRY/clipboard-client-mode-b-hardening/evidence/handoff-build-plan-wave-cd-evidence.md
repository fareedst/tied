# build-plan wave CD — evidence

**Date:** 2026-11-28  
**Request:** REQ-TIED_ADVERSARIAL_INQUIRY / clipboard-client-mode-b-hardening  
**Gate policy:** advisory (`pre_implementation` gate remained blocked on tracker sparseness; wave proceeded per PLAN)

## Product files

| File | Purpose |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/statement-tag-binding.ts` | Trailing-only `resolveStatementIdsForObservation` |
| `mcp-server/src/adversarial-inquiry/statement-tag-validator.ts` | `validateStatementTagPlacement` (new) |
| `mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts` | Tag placement in preflight/parse; R2 message suppress |
| `mcp-server/src/adversarial-inquiry/types.ts` | `evidenceClass` on observations |
| `mcp-server/src/adversarial-inquiry/core.ts` | Skip completeness for `non_behavioral` |
| `docs/adversarial-inquiry-adoption.md` | Statement id binding: authoritative trailing-only |

## LEAP (MCP)

- `REQ-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING` + ARCH/IMPL + pseudo-code sidecar
- `REQ-TIED_AI_NON_BEHAVIORAL_EVIDENCE` + ARCH/IMPL + pseudo-code sidecar

## Tests touched

`statement-tag-binding.test.ts`, `statement-tag-validator.test.ts`, `csharp-evidence-adapter.test.ts`, `core.test.ts`, `go-evidence-adapter.test.ts`, `javascript-evidence-adapter.test.ts`, `minitest-adapter.test.ts`

## Verification command

```bash
cd mcp-server && npm run build && node scripts/run-mcp-tests.mjs src/adversarial-inquiry/structured-errors.test.ts src/adversarial-inquiry/ledger-line-kinds.test.ts src/adversarial-inquiry/ledger-replay.test.ts src/adversarial-inquiry/checklist-integration.test.ts src/adversarial-inquiry/csharp-evidence-adapter.test.ts src/adversarial-inquiry/csharp-project-orchestrator.test.ts src/adversarial-inquiry/statement-tag-binding.test.ts src/adversarial-inquiry/statement-tag-validator.test.ts src/adversarial-inquiry/core.test.ts && npx tsc -b
```

` tied_validate_consistency`: ok

## Completion signals (wave CD only)

| Signal | Status |
| --- | --- |
| Machine | **incomplete** — parent `close_out` still blocked; verification gate advisory |
| Process | wave CD product + LEAP tokens for P1 scope |
| Ledger | not_run |

## Do next

`@build-plan` wave E only (do not close-out until wave E).