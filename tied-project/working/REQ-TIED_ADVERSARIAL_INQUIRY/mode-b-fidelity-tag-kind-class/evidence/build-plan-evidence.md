# build-plan — mode-b-fidelity-tag-kind-class

**Date:** 2026-11-28

## Delivered

| Item | Location |
| --- | --- |
| `compareDirection` kind-class branch | `mcp-server/src/adversarial-inquiry/core.ts` |
| RED/GREEN K1–K4 | `mcp-server/src/adversarial-inquiry/core.test.ts` |
| LEAP REQ/ARCH/IMPL + pseudo-code sidecar | `tied-project/requirements|architecture-decisions|implementation-decisions/*TAG_BOUND*` |
| Adoption | `docs/adversarial-inquiry-adoption.md` |
| Vocab RECORD | `tied-project/vocab/fidelity-research.md` |

**TIED:** `tied_validate_consistency` ok (2026-11-28).

**Smoke:** [client-smoke-evidence.md](client-smoke-evidence.md) — tag_bound_semantic **106 → 46** (kind mismatch residual).

**Deferred:** store `feedback.yaml` mirror; integrated verification activation / close-out; optional kind-taxonomy follow-on for 46 residuals.

## Verification

```bash
cd mcp-server && node --import tsx --test src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```

Exit 0 (2026-11-28).