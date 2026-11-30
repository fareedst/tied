# impact-discovery — pass 2

## Files (build-plan)

| Path | Change |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/specification-from-pseudocode.ts` | Two-phase: detect any S-nn → omit untagged `statement-{n}` |
| `mcp-server/src/adversarial-inquiry/specification-from-pseudocode.test.ts` | J2, J4 amend; add J7 |
| `mcp-server/src/adversarial-inquiry/core.test.ts` | K4 mixed sidecar completeness |
| `docs/adversarial-inquiry-adoption.md` | Tagged sidecar completeness subsection |
| `tied-project/implementation-decisions/IMPL-TIED_ADVERSARIAL_INQUIRY-pseudocode.md` | PARSE_SPECIFICATION_FROM_PSEUDOCODE contract note |

## Unchanged

- `project-orchestrator.ts` wiring (calls same parser)
- `compareDirection` / adapters