# build-plan evidence — adversarial-step-typed-evidence

**Date:** 2026-11-29

## Commands

```bash
cd mcp-server && npm run build
node --import tsx --test src/typed-step-evidence.test.ts
node --import tsx --test src/adversarial-inquiry/ledger-replay.test.ts
node --import tsx --test src/adversarial-inquiry/finding-disposition.test.ts
node --import tsx --test src/checklist-validator.test.ts
node --import tsx --test src/fixture-corpus-regression.test.ts
```

All targeted suites **pass** after implementation.

## Modules touched

- `mcp-server/src/typed-step-evidence.ts` (new)
- `mcp-server/src/checklist-validator.ts` (integrate typed + strict eligibility advisory)
- `mcp-server/src/adversarial-inquiry/ledger-replay.ts` (informational bulk filter)
- `mcp-server/src/adversarial-inquiry/finding-disposition.ts` (`BULK_NON_INFORMATIONAL_OBSERVED`)