# impact-discovery

## Files (build-plan)

| Path | Change |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/minitest-adapter.ts` | Import `orderFromStatementId`; `tagBound`; `evidenceBinding` + spec `order` in observation loop |
| `mcp-server/src/adversarial-inquiry/minitest-adapter.test.ts` | MT-T1..MT-T4 |
| `tied-project/implementation-decisions/IMPL-TIED_ADVERSARIAL_INQUIRY-pseudocode.md` | PARSE_MINITEST_ASSERTIONS binding POST |
| `docs/adversarial-inquiry-adoption.md` | Minitest tag-bound note |

## Unchanged

- `core.ts`, `csharp-evidence-adapter.ts`, `powershell-evidence-adapter.ts`, `statement-tag-binding.ts` (except existing export use)
- `go-evidence-adapter.ts` (deferred slice)

## Upstream dependency

Tag resolution on Ruby `# S-nn` (test R1) and location hygiene (T-MINITEST-LOC-*).