# build-plan wave AB — evidence

**Date:** 2026-11-28  
**Request:** REQ-TIED_ADVERSARIAL_INQUIRY / clipboard-client-mode-b-hardening

## Product files

| File | Purpose |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/structured-errors.ts` | `AdversarialInquiryError`, ledger diagnostics |
| `mcp-server/src/adversarial-inquiry/ledger-line-kinds.ts` | `KNOWN_LEDGER_LINE_KINDS`, `parseLedgerJsonlLine` |
| `mcp-server/src/adversarial-inquiry/ledger-replay.ts` | Fail-closed replay |
| `mcp-server/src/adversarial-inquiry/checklist-integration.ts` | Shared JSONL parse on append |
| `mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts` | `preflightCsharpAssertions` |
| `mcp-server/src/adversarial-inquiry/project-orchestrator.ts` | `CSHARP_ASSERT_PREFLIGHT_FAILED` |

## Tests touched

`structured-errors.test.ts`, `ledger-line-kinds.test.ts`, `ledger-replay.test.ts`, `checklist-integration.test.ts`, `csharp-evidence-adapter.test.ts`, `csharp-project-orchestrator.test.ts`

## Verification command

```bash
cd mcp-server && npm run build && node scripts/run-mcp-tests.mjs src/adversarial-inquiry/structured-errors.test.ts src/adversarial-inquiry/ledger-line-kinds.test.ts src/adversarial-inquiry/ledger-replay.test.ts src/adversarial-inquiry/checklist-integration.test.ts src/adversarial-inquiry/csharp-evidence-adapter.test.ts src/adversarial-inquiry/csharp-project-orchestrator.test.ts && npx tsc -b
```

## LEAP

Deferred to close-out or wave CD/E (indexes not updated in wave AB).