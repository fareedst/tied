# Session handoff — TypeScript Mode B adversarial inquiry (next)

| Field | Value |
| --- | --- |
| **handoff_kind** | `session` |
| **date** | 2026-11-27 |
| **request_token** | REQ-TIED_ADVERSARIAL_INQUIRY |
| **sub_scope** | typescript-mode-b |
| **prompt_type** | close-out-store-amendment (complete) |
| **plan_phase** | `post-build` |
| **gate_policy** | `advisory` |
| **depth_tier** | `integrated` (proposed — match C# amendment) |

## Resume prompt

> **`@refine-plan`** — TypeScript/JavaScript Mode B for `[REQ-TIED_ADVERSARIAL_INQUIRY]`, amend-only. Mirror C# slices; first smoke on store `mcp-server` `*.test.ts`.

## Predecessor (done)

| Sub-scope | Evidence |
| --- | --- |
| C# Mode B | [`../../csharp-mode-b/`](../csharp-mode-b/) · commits `c43cdea3`, `7c9b4799` |
| Parent handoff | [`../../evidence/session-handoff.md`](../../evidence/session-handoff.md) |

## Problem (current)

- `resolveModeBManifestProfile` accepts `.rb`, `_test.go`, `.cs` only.
- No adapter for Vitest/Jest/Mocha-style `expect(...)` in `.ts` / `.js` test files.

## Desired (draft — sponsor refine)

| Slice | Deliverable |
| --- | --- |
| 0 | Test path profile (e.g. `.test.ts`, `.spec.ts`, `.test.js`) → `languages: ["javascript"]`, `testClassifiers: ["javascript"]` (or `typescript` — **decide in refine**) |
| 1 | `javascript-evidence-adapter.ts` (or `typescript-evidence-adapter.ts`) — framework detection; provenance `javascript-vitest` / `javascript-jest` |
| 2 | Orchestrator dispatch + fail-closed (same contract as C#) |
| 3 | `mcp-server/test/fixtures/adversarial-inquiry-javascript-mode-b/` |
| 4 | LEAP: `PARSE_JAVASCRIPT_TEST_EVIDENCE` (name TBD) in `IMPL-TIED_ADVERSARIAL_INQUIRY-pseudocode.md` |
| 5 | Client/smoke: **`mcp-server/src/**/*.test.ts`** (dogfood before external client) |

## Sponsor decisions (open — Touchpoint 1)

| Decision | Options | Notes |
| --- | --- | --- |
| Classifier token | `javascript` vs `typescript` | C# uses single `csharp` + framework in provenance |
| Framework v1 | Vitest + Jest vs +Mocha vs +node:test | Cost scales like C# three-framework ship |
| Path suffixes | `.test.ts`, `.spec.ts`, `.test.js`, `__tests__/*` | Explicit deny list for `.spec.ts` in non-test dirs if needed |
| Unsupported v1 | snapshots, `testing-library`, long chains | Document `unsupported_adapter` boundary (advisory) |
| Parser | Line/regex (no AST) | Same as C#/Go |

## Code touchpoints (read first)

| File | Role |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/project-scope-loader.ts` | Add TS/JS path detection |
| `mcp-server/src/adversarial-inquiry/project-orchestrator.ts` | Dispatch branch |
| `mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts` | Reference adapter shape |
| `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/csharp-mode-b/test-strategy.md` | RED ID pattern (S/X/O*) |

## Plan execution steps

### Required

- [x] `refine-plan-pass-1` — PLAN.md, test-strategy.md, CITDP, tracker, vocab RECORD
- [x] `build-plan` — RED → implementation slices 0–5 ([build-plan-evidence.md](build-plan-evidence.md))
- [x] `close-out-store-amendment` — traceable commit ([close-out-evidence.md](close-out-evidence.md))

### Optional

- [ ] Store feedback row if sponsor files client feedback

## Authoritative refs

| Kind | Path |
| --- | --- |
| PLAN | [../PLAN.md](../PLAN.md) |
| Test strategy | [../test-strategy.md](../test-strategy.md) |
| CITDP | [../CITDP-TypeScript-Mode-B.yaml](../CITDP-TypeScript-Mode-B.yaml) |
| Tracker | [../checklist-tracker.yaml](../checklist-tracker.yaml) |

## Environment

| Key | Value |
| --- | --- |
| **workspace_root** | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| **TIED_BASE_PATH** | `/Users/fareed/Documents/dev/chatgpt/stdd/tied-project` |
| **execution_site** | TIED store (`mcp-server/`) |

## Completion signals

- **Machine:** `cd mcp-server && npm test` green (see [build-plan-evidence.md](build-plan-evidence.md))
- **Process:** build-plan evidence recorded; integrated `sub-adversarial-inquiry-pass` still pending
- **Ledger:** traceable commit — see [traceable-commit-evidence.md](traceable-commit-evidence.md)
- **Integrated `close_out`:** not claimed (`sub-adversarial-inquiry-pass` pending)

## Do next

Manual store smoke: `tied_adversarial_inquiry_run` on `mcp-server/src/adversarial-inquiry/*.test.ts`.

## Constraints

- Amend-only `[REQ-TIED_ADVERSARIAL_INQUIRY]`; methodology LEAP in `tied-bundle/`.
- Preserve C# / Go / Ruby regression fixtures.
- Fail-closed unknown `testClassifiers` (no Minitest fall-through).