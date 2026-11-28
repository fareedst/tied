# Store smoke — TIED TS dogfood Wave 0

**date:** 2026-11-27  
**sub_scope:** tied-ts-dogfood-study  
**closes:** typescript-mode-b slice 5 (deferred store dogfood)

## Preconditions

- `cd mcp-server && npm run build`
- `tied-cli.sh tied_adversarial_inquiry_run @…/evidence/wave0/*.json` (`TIED_BASE_PATH` → `tied-project/`)

## A. Scope profile — **pass**

Mode B accepts repository-relative `.test.ts` under `mcp-server/` with `languages: ["javascript"]`, `testClassifiers: ["javascript"]`.

## B. Adapter preflight (`parseJavascriptTestEvidence`)

| File | behavior | failure | `unsupported_adapter` | provenance |
| --- | ---: | ---: | ---: | --- |
| `javascript-evidence-adapter.test.ts` | 0 | 0 | 30 | — |
| `javascript-project-scope-loader.test.ts` | 12 | 0 | 0 | `javascript-node-test` |
| `project-orchestrator.test.ts` | 24 | 0 | 0 | `javascript-node-test` |

**Note:** adapter unit tests exercise **inline Vitest snippet strings**, not file-level `assert.*`; v1 regex sees only `assert.*` in the file body → expected proof boundary for W0-1.

## C. Full `tied_adversarial_inquiry_run` (Mode B)

| run_id | test_path | `ok` | `verdict` | Notes |
| --- | --- | --- | --- | --- |
| `tts-w0-smoke-001` | `javascript-evidence-adapter.test.ts` | true | UNRESOLVED | No inline `production_evidence`; obligation completeness (advisory) |
| `tts-w0-smoke-002` | `javascript-project-scope-loader.test.ts` | true | UNRESOLVED | Same; path dispatch + loader green |
| `tts-w0-smoke-003` | `project-orchestrator.test.ts` | true | UNRESOLVED | Same; orchestrator dispatch green |

Artifacts (regenerable): `tied-bundle/working/REQ-TIED_ADVERSARIAL_INQUIRY/adversarial-inquiry/phase-verification/` (latest run overwrites per `run_id`).

## D. Smoke verdict

| Criterion | Result |
| --- | --- |
| SC-TTS-WAVE0-SMOKE-DOCUMENTED | **pass** (this file) |
| Mode B dispatch on store `*.test.ts` | **pass** (`ok: true`) |
| `javascript-node-test` on scope/orchestrator tests | **pass** (preflight) |
| Zero UNRESOLVED on full inquiry without production_evidence | **not required** (advisory v1) |

Inputs: [`evidence/wave0/`](wave0/)