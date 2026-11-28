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