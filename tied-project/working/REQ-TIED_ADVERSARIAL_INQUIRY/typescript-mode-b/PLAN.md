---
name: JavaScript/TypeScript Mode B adversarial inquiry
overview: "Amend [REQ-TIED_ADVERSARIAL_INQUIRY] so Mode B accepts Vitest/Jest/node:test style .ts/.js test sources; dogfood on store mcp-server *.test.ts."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/typescript-mode-b
refine: "refine-plan pass 1"
plan_phase: pre-implementation
depth_tier: integrated
gate_policy: advisory
---

# PLAN — JavaScript/TypeScript Mode B adversarial inquiry (amendment)

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — no new REQ token)  
**Predecessor:** [C# Mode B](../csharp-mode-b/PLAN.md) (commits `c43cdea3`, `7c9b4799`)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** exercised in build-plan (2026-11-27)

**Jev plan-skills adjunct:** skipped (MCP adapter slice; no store dogfood uses `node:test` + `node:assert`, not Vitest `expect`).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | Amend existing REQ/ARCH/IMPL only | **Costly** — LEAP edits methodology `tied-bundle/` records |
| Manifest classifier | Single `javascript` in `testClassifiers`; framework in adapter + `provenance` suffix | Reversible (mirrors `csharp`) |
| Manifest `languages` | `["javascript"]` for all accepted TS/JS test paths | Reversible |
| TypeScript vs JavaScript token | Use **`javascript`** only (no parallel `typescript` classifier) | Reversible |
| Framework scope v1 | **Vitest + Jest + node:test** in one amendment | **Costly** — three parsers; node:test required for mcp-server dogfood |
| Path acceptance | `.test.ts`, `.spec.ts`, `.test.js`, `.spec.js`, and `__tests__/*.ts|js` | Reversible |
| Plain `.ts` / `.js` (no test suffix) | `INVALID_INPUT` — unlike C# where any `.cs` qualifies | Reversible |
| Parser strategy | Line/regex (match Go/C#/Minitest); no TypeScript AST | Reversible |
| Orchestrator dispatch | Explicit branch for `javascript`; retain fail-closed for unknown classifiers | Reversible (C# already removed Minitest fall-through) |
| Unsupported v1 | Snapshots (`toMatchSnapshot`), Testing Library queries, long matcher chains, `expect.soft`, custom asymmetric matchers | Reversible — advisory `unsupported_adapter` |
| Store smoke (slice 5) | `mcp-server/src/adversarial-inquiry/*.test.ts` and composition cases on representative `*.test.ts` | Reversible |
| Client smoke (later) | External client deferred until store dogfood green | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **JavaScript Mode B adapter** | `PARSE_JAVASCRIPT_TEST_EVIDENCE` path: approved test path suffix, `languages: javascript`, classifier `javascript` |
| **javascript provenance** | Observation `provenance`: `javascript-vitest` \| `javascript-jest` \| `javascript-node-test` |
| **fail-closed Mode B dispatch** | Unknown `testClassifiers[0]` → error diagnostic (unchanged from C# amendment) |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (JavaScript Mode B row).

### Store proof-boundary preview (node:test)

`mcp-server` tests uniformly import `describe`/`it` from `node:test` and assertions from `node:assert/strict` (no `expect(...)` in tree today). Representative asserts in adversarial-inquiry tests:

- **behavior:** `assert.equal`, `assert.deepEqual`, `assert.match`, truthy checks via `assert.equal(x, true)`
- **failure:** `assert.throws`, `assert.rejects` (single-line openings)
- **unsupported_adapter (v1):** snapshot matchers, multi-line `expect` chains, `assert.partialDeepStrictEqual`, unlisted `assert.*`

**Integrated dogfood:** inquiry may emit **UNRESOLVED** for unsupported constructs in large test files; sponsor accepts advisory proof boundary for v1.

### Problem (current)

- [`resolveModeBManifestProfile`](../../../../mcp-server/src/adversarial-inquiry/project-scope-loader.ts) accepts `.rb`, `_test.go`, `.cs` only.
- No adapter for Vitest/Jest/node:test assertion syntax in `.ts` / `.js` test files.

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | Test path profile + `detectJavascriptTestClassifier`; updated `INVALID_INPUT` message |
| 1 | [`javascript-evidence-adapter.ts`](../../../../mcp-server/src/adversarial-inquiry/javascript-evidence-adapter.ts) + unit tests (three frameworks) |
| 2 | Orchestrator dispatch branch + MCP schema text |
| 3 | `mcp-server/test/fixtures/adversarial-inquiry-javascript-mode-b/` |
| 4 | LEAP: `PARSE_JAVASCRIPT_TEST_EVIDENCE` in `tied-bundle/` REQ/ARCH/IMPL + pseudocode |
| 5 | Store smoke on `mcp-server/src/**/*.test.ts` (node:test path first) |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-TypeScript-Mode-B.yaml](CITDP-TypeScript-Mode-B.yaml)

### Architecture

```mermaid
flowchart TB
  mcp[tied_adversarial_inquiry_run]
  loader[loadProjectScope]
  profile[resolveModeBManifestProfile]
  dispatch[parseProjectTestEvidence]
  adapter[javascript-evidence-adapter]
  mcp --> loader --> profile
  loader --> dispatch
  dispatch --> adapter
```

### Assertion matrix (v1)

**Vitest / Jest (shared `expect` surface)**

- **behavior:** `expect(x).toBe`, `.toEqual`, `.toStrictEqual`, `.toBeTruthy`, `.toBeFalsy`, `.toBeNull`, `.toBeDefined`
- **failure:** `expect(fn).toThrow`, `expect(promise).rejects.toThrow` (line-local)
- **unsupported_adapter:** `.toMatchSnapshot`, `.toMatchInlineSnapshot`, Testing Library `screen.*`, `expect.soft`, unlisted matchers

**node:test + node:assert**

- **behavior:** `assert.equal`, `assert.deepEqual`, `assert.strictEqual`, `assert.ok`, `assert.match`
- **failure:** `assert.throws`, `assert.rejects`
- **unsupported_adapter:** `assert.snapshot`, partial deep helpers, unlisted `assert.*`

**Framework detection**

- Vitest: `from "vitest"` / `from 'vitest'` or `@vitest/expect` import
- Jest: `from "@jest/globals"` or `jest` global reference in header comment block
- node:test: `from "node:test"` paired with `from "node:assert"` or `node:assert/strict`
- Conflicting or missing signals → `unsupported_adapter` on first assertion line

### Unchanged behavior

- Go, Ruby, and C# Mode B paths and fixtures (regression green).
- Production path reads for any extension (text only).
- Mode A / checklist inquiry core semantics.

### Non-goals

- Running Vitest/Jest/node:test in CI inside inquiry; Babel/SWC/TS compiler AST.
- Full `expect` matcher catalog or Chai-style assert libraries.
- Mocha-only projects in v1 (defer unless sponsor expands framework matrix).

### Falsification (CITDP)

- `.test.ts` path still returns `INVALID_INPUT` after build.
- `javascript` classifier not dispatched to new adapter.
- `javascript-vitest` observations break obligation parity vs Go fixture for same graph shape.
- Store `csharp-project-scope-loader.test.ts` dogfood produces zero behavior observations from supported asserts.

### Costly choices (surface at build)

| Choice | Consequence |
| --- | --- |
| Three frameworks one ship | Larger RED surface; store validates node:test first |
| Test-suffix-only paths | Callers passing bare `.ts` production files as `test_path` get hard `INVALID_INPUT` |
| Regex parsers | Multi-line `expect(...)` → `ambiguous_assertion`; affects large mcp-server tests |

---

## Do next

**`@build-plan`** — RED tests per [test-strategy.md](test-strategy.md), then implementation slices 0–5.

Do **not** start product code in refine-plan.