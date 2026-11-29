# build-plan evidence — PowerShell Mode B

**Date:** 2026-11-29

## Commands

| Command | Result |
| --- | --- |
| `cd mcp-server && npm test` | 2293 pass, 0 fail |
| `cd mcp-server && npx tsc -b` | ok |
| `tied_validate_consistency` | ok |

## Deliverables

- `mcp-server/src/adversarial-inquiry/powershell-evidence-adapter.ts`
- Scope loader + orchestrator + `statement-tag-binding` (`powershell`)
- Unit tests: adapter, scope loader, orchestrator
- Fixture: `mcp-server/test/fixtures/adversarial-inquiry-powershell-mode-b/`
- Docs: `adversarial-inquiry-client-checklist.md`, `adversarial-inquiry-adoption.md` § PowerShell
- IMPL pseudo-code: `PARSE_POWERSHELL_TEST_EVIDENCE` + BUILD_PROJECT steps

## Client smoke (adapter-only)

`tests/test-fetch-installer.ps1`: `resolveModeBManifestProfile` → `powershell`; `parsePowershellTestEvidence` → 15 harness observations (`powershell-harness`). Full Mode B inquiry on client deferred (IMPL specs + `# S-nn` tags + slice 6).