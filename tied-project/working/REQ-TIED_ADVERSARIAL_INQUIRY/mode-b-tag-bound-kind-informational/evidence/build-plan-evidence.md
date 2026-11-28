# build-plan evidence — mode-b-tag-bound-kind-informational

**Date:** 2026-11-28

## LEAP

| Token | Change |
| --- | --- |
| `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH` | Informational kind mismatch + polarity guard |
| `ARCH-TIED_AI_TAG_BOUND_STATEMENT_MATCH` | Verdict excludes informational |
| `IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH` | Pseudo-code + `isTagBoundPolarityContradiction` |

## Code

- `mcp-server/src/adversarial-inquiry/types.ts` — `FidelityFindingKind` += `informational`
- `mcp-server/src/adversarial-inquiry/core.ts` — compareDirection + exported heuristic
- `mcp-server/src/adversarial-inquiry/core.test.ts` — K2, K2′, K5–K7, K6 v1
- `docs/adversarial-inquiry-adoption.md`, `tied-project/vocab/fidelity-research.md`

## Verification

- `core.test.ts`: pass
- Client smoke: [client-smoke-evidence.md](client-smoke-evidence.md) — **PASS**, 19 informational