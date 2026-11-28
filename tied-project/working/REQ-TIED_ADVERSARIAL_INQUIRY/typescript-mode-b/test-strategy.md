# Test strategy — JavaScript/TypeScript Mode B adversarial inquiry amendment

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · [IMPL-TIED_ADVERSARIAL_INQUIRY] · [ARCH-TIED_ADVERSARIAL_INQUIRY]  
**CITDP:** [CITDP-TypeScript-Mode-B.yaml](CITDP-TypeScript-Mode-B.yaml)

## Module boundaries

| Module | Path | Validates independently |
| --- | --- | --- |
| Scope profile | `project-scope-loader.ts` | `resolveModeBManifestProfile`, `loadProjectScope` for approved TS/JS test paths |
| JS adapter | `javascript-evidence-adapter.ts` (new) | Per-framework assertion parsing |
| Orchestrator dispatch | `project-orchestrator.ts` | `parseProjectTestEvidence` routing for `javascript` |
| MCP surface | `tools/index.ts` | Schema text only (binding optional) |

## RED cases — scope loader (S*)

| ID | Input | Expected |
| --- | --- | --- |
| S1 | `src/foo.test.ts` | `{ languages: ["javascript"], testClassifiers: ["javascript"] }` |
| S1b | `src/foo.spec.js` | Same profile |
| S1c | `src/__tests__/bar.ts` | Same profile |
| S2 | `src/foo.ts` (no test suffix) | `INVALID_INPUT` |
| S3 | Load fixture mini-project with Vitest test | `ok: true`; test source contains `vitest` or `expect` |
| S4 | `../escape.test.ts` | `UNSAFE_PATH` (same as Go/C#) |
| S5 | `csharp/tests/Foo.cs` | Unchanged `csharp` profile (regression) |

## RED cases — javascript adapter (V/J/N*)

### Vitest (V*)

| ID | Source snippet | Expected |
| --- | --- | --- |
| V1 | `import { expect, it } from "vitest"; expect(x).toBe(1);` | behavior; `provenance: javascript-vitest` |
| V2 | `expect(() => fn()).toThrow();` | failure |
| V3 | `expect(x).toMatchSnapshot();` | `unsupported_adapter` |

### Jest (J*)

| ID | Source | Expected |
| --- | --- | --- |
| J1 | `import { expect, test } from "@jest/globals"; expect(x).toEqual(1);` | behavior; `provenance: javascript-jest` |
| J2 | `await expect(p).rejects.toThrow();` | failure |
| J3 | `expect.soft(x).toBe(1);` | `unsupported_adapter` |

### node:test (N*)

| ID | Source | Expected |
| --- | --- | --- |
| N1 | `import assert from "node:assert/strict"; assert.equal(1, x);` | behavior; `provenance: javascript-node-test` |
| N2 | `assert.throws(() => { throw new Error(); });` | failure |
| N3 | Excerpt from `csharp-evidence-adapter.test.ts` patterns mapped to assert | ≥1 behavior obs where asserts match v1 matrix |

### Framework detection (F*)

| ID | Case | Expected |
| --- | --- | --- |
| F1 | Both `from "vitest"` and `from "@jest/globals"` | `unsupported_adapter` (ambiguous framework) |
| F2 | No framework import; bare `expect(` only | Vitest/Jest heuristic or unsupported on first line |

## RED cases — orchestrator (O*)

| ID | Case | Expected |
| --- | --- | --- |
| O1 | Fixture `case-good-vitest` | observation provenance `javascript-vitest` |
| O2 | Fixture `case-good-jest` / `case-good-node-test` | Matching provenance |
| O3 | Manifest classifier `typo-unknown` (injected test) | Fail-closed; no Minitest observations |
| O4 | Go + Ruby + C# existing fixtures | Unchanged pass (regression) |

## Composition / fixtures

Tree: `mcp-server/test/fixtures/adversarial-inquiry-javascript-mode-b/`  
Layout mirrors `adversarial-inquiry-csharp-mode-b`: `mini-project/`, `cases/*/mode-b-input.json`, minimal TIED YAML under `tied-project/`.

Cases:

- `case-good-vitest` — divide-style mini production + Vitest test
- `case-good-jest` — synthetic Jest test file
- `case-good-node-test` — node:test + assert (mirror store style)
- `case-unsupported-assertion` — snapshot or Testing Library query

## Security

- Same `realpath` confinement as Go/C# Mode B; no test runner execution.

## Verification commands (post-build)

```bash
cd mcp-server && npm test
cd mcp-server && npx tsc -b
```

## Store smoke (slice 5 — not RED)

| Check | Path |
| --- | --- |
| test_path | `mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.test.ts` (representative node:test file) |
| production_path | Co-located module under test (per Mode B input contract) |
| impl_token | `IMPL-TIED_ADVERSARIAL_INQUIRY` |

Expect non-empty `testEvidence` with `javascript-node-test` provenance for supported `assert.*` lines; advisory UNRESOLVED rows acceptable for unsupported constructs.