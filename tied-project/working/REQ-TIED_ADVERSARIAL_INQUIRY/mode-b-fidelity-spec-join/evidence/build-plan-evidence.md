# build-plan — mode-b-fidelity-spec-join

**Date:** 2026-11-28

## Delivered

| Slice | Artifact |
| --- | --- |
| 0 | `mcp-server/src/adversarial-inquiry/specification-from-pseudocode.ts` + J* tests |
| 1–2 | `project-orchestrator.ts` `extractSpecification`; `core.ts` string path |
| 4 | `core.test.ts` K1 join regression |
| 5 | `docs/adversarial-inquiry-adoption.md` § specification id join |
| 6 | `evidence/client-smoke-evidence.md` (deferred local re-run) |

## Verification

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/specification-from-pseudocode.test.ts src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```

Exit 0 on both (2026-11-28 session).

---

## Pass 2 — tagged sidecar mode (ring P1)

**Date:** 2026-11-29 · **LEAP:** `lp-2026-11-29T23-41-50-394Z-fc5ab09f8814`

| Slice | Artifact |
| --- | --- |
| 0 | J7 + amended J2/J4 expectations in `specification-from-pseudocode.test.ts` |
| 1 | `taggedSidecarMode` pre-scan in `specification-from-pseudocode.ts` |
| 2 | `core.test.ts` K4 mixed sidecar (no `statement-1`..`6` completeness) |
| 3 | `IMPL-TIED_ADVERSARIAL_INQUIRY-pseudocode.md` `PARSE_SPECIFICATION_FROM_PSEUDOCODE`; adoption doc tagged-sidecar § |
| 4 | `npm test` + `npx tsc -b` exit 0 (2026-11-29) |

**Do not** `mark_applied` on LEAP until sponsor commits countermeasure.