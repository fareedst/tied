# Test strategy — Minitest test location path

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · `minitest-adapter.ts`  
**CITDP:** [CITDP-Minitest-Location-Path.yaml](CITDP-Minitest-Location-Path.yaml)

## Module boundary

| Module | Path | Scope |
| --- | --- | --- |
| Minitest evidence adapter | `mcp-server/src/adversarial-inquiry/minitest-adapter.ts` | `parseMinitestAssertions` → `source.location` |
| Orchestrator wiring | `project-orchestrator.ts` | **unchanged** — already passes full `testPath` |

**Reference parity:** `javascript-evidence-adapter.ts` `sourceLocation` — `` location: `${base}:${line}` `` with `base = testCaseId ?? "test.ts"`.

## Implementation order (build-plan)

1. RED in `minitest-adapter.test.ts` (no production edits until RED fails for the right reason).
2. GREEN: extract `locationBase(testCaseId)` + `sourceLocation` in `minitest-adapter.ts`.
3. `npm test` scoped to minitest adapter; `npx tsc -b`.

## RED cases

| ID | Setup | Expected |
| --- | --- | --- |
| **T-MINITEST-LOC-1** | `testCaseId: "tests/test-fetch-server.rb"`, source with `assert x` on line 2 | `observations[0].source.location === "tests/test-fetch-server.rb:2"` |
| **T-MINITEST-LOC-2** | No `testCaseId`, one `assert` line | Location starts with `minitest.rb:` |
| **T-MINITEST-LOC-3** | `testCaseId: "ValidatorTest"`, one `assert` | `ValidatorTest.rb:line` (short id gets suffix once) |

## Composition / E2E

**Not required** — behavior is pure string formatting on adapter input. Operator witness: rerun Mode B inquiry and spot-check finding `source.location` in JSON output.

## Out of scope

- `project-orchestrator.test.ts` changes unless build finds a separate regression (unlikely).