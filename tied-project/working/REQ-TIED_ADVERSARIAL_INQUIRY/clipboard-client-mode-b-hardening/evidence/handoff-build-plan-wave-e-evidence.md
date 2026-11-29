# build-plan wave E — evidence

**Date:** 2026-11-28  
**Request:** REQ-TIED_ADVERSARIAL_INQUIRY / clipboard-client-mode-b-hardening

## Product files

| File | Purpose |
| --- | --- |
| `finding-disposition.ts` | `sponsor_ref` required for non-bulk accept; `accepted_risk_expires_at`; bulk `gate_snapshot_id` |
| `ledger-replay.ts` | `hasExpiredAcceptedRiskDispositions` |
| `checklist-validator.ts` | Advisory `accepted_risk_expired` in `validateFindingDisposition` |
| `tools/index.ts` | MCP schema `accepted_risk_expires_at` |

## LEAP

- Amended `REQ-TIED_AI_MODE_B_FINDING_DISPOSITION` description + SC-DISP-E-EXPIRY-ADVISORY
- Updated `IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION-pseudocode.md`

## Tests (T-DISP-E01..E04)

`finding-disposition.test.ts` — all four wave E RED cases green

## Verification

```bash
cd mcp-server && npm run build && node scripts/run-mcp-tests.mjs \
  src/adversarial-inquiry/finding-disposition.test.ts \
  src/adversarial-inquiry/ledger-replay.test.ts \
  src/checklist-remediation-acceptance.test.ts && npx tsc -b
```

Full clipboard hardening slice:

```bash
cd mcp-server && npm run build && node scripts/run-mcp-tests.mjs \
  src/adversarial-inquiry/structured-errors.test.ts \
  src/adversarial-inquiry/ledger-line-kinds.test.ts \
  src/adversarial-inquiry/ledger-replay.test.ts \
  src/adversarial-inquiry/checklist-integration.test.ts \
  src/adversarial-inquiry/csharp-evidence-adapter.test.ts \
  src/adversarial-inquiry/csharp-project-orchestrator.test.ts \
  src/adversarial-inquiry/statement-tag-binding.test.ts \
  src/adversarial-inquiry/statement-tag-validator.test.ts \
  src/adversarial-inquiry/core.test.ts \
  src/adversarial-inquiry/finding-disposition.test.ts && npx tsc -b
```

## Do next

`@close-out` for clipboard-client-mode-b-hardening (all build waves complete).