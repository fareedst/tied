# PLAN — [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION]

| Field | Value |
| --- | --- |
| **Token** | `REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION` |
| **Workflow** | `@add-feature` (this pass) → `@refine-plan` → `@build-plan` → `@close-out` |
| **plan_phase** | `close_out_complete` |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **Origin** | Sponsor batch — failing `npm test` / `test-all` after `TIED_MCP_TEST_REPO_ROOT` harness + kb-import skill bootstrap |

---

## Sponsor intent (RESOLVE)

| Term | Meaning |
| --- | --- |
| **Harness store root** | `run-mcp-tests.mjs` sets `TIED_MCP_TEST_REPO_ROOT` to the methodology store so ephemeral fixtures can read store metadata |
| **Ephemeral methodology fixture** | Temp `tied-project/` trees with local `methodology/` (legacy copied-tree) or mini-project vocabulary fixtures |
| **Resolver precedence** | `TIED_STORE_ROOT` / `TIED_MCP_TEST_REPO_ROOT` resolve store `tied-bundle/` **before** `legacy_methodology_dir` under the temp base |
| **Parity gap** | Disk-side probes saw store corpus; bundled/env probes saw fixture corpus → `in_methodology_index` mismatch |
| **clearStoreRootEnv** | Shared helper to unset harness store keys when tests assert local methodology or project-only golden output |

**Related same batch (adjunct, not primary REQ scope):**

- `tools/bundled-kb-import-curation-skill` in `manifest.json` → update `feedback-skill.test.ts` catalog expectation
- `lint-stale-layout` — skill `SKILL.md` must not use bare `templates/` paths (use `tools/bundled-kb-import-curation-skill/templates/...`)

---

## Problem (locked)

| Symptom | Root cause |
| --- | --- |
| `bundled-methodology-read` parity fails | Disk probe uses store `tied-bundle/` via `TIED_MCP_TEST_REPO_ROOT` instead of fixture `methodology/` |
| `detail-loader-sentinel` reads project copy | Same — methodology-first assertion never hits local `methodology/` |
| `vocabulary-explorer.composition` golden drift | Pipeline merged full store REQ corpus into envelope under harness env |
| `feedback-skill` deepEqual | New standalone skill `kb-import-curation` in bootstrap manifest |
| `lint_stale_layout` step 7/9 | Bare `` `templates/...` `` in kb-import skill prose |

---

## Scope

| In | Out |
| --- | --- |
| `clearStoreRootEnv` + snapshot/restore in `tied-path-env.ts` / `test-helpers/client-path-env.ts` | Changing production resolver order for live clients |
| Disk-side `compareDiskAndBundledParity` clears store roots | Global unset of `TIED_MCP_TEST_REPO_ROOT` in `run-mcp-tests.mjs` |
| Test `beforeEach` isolation in affected suites | New REQ for full kb-import product surface |
| kb-import skill lint path + catalog test expectation | kb-import-register/drift-check implementation beyond manifest |

---

## Implementation status (ad-hoc landed — LEAP at build-plan)

| Area | Files (working tree) | Status |
| --- | --- | --- |
| Shared env helper | `mcp-server/src/tied-path-env.ts`, `test-helpers/client-path-env.ts` | landed |
| Parity probe | `bundled-methodology-read.ts` | landed |
| Tests | `bundled-methodology-read.test.ts`, `detail-loader-sentinel.test.ts`, `vocabulary-explorer.composition.test.ts`, `e2e/feedback-skill.test.ts` | landed |
| Skill lint | `tools/bundled-kb-import-curation-skill/SKILL.md` | landed |

**Verification witness:** `npm run test` in `mcp-server`; `node tools/bootstrap/lint-stale-layout.mjs <repoRoot>` → 0 findings.

---

## build-plan steps (enqueue)

| Step | Slug | Work |
| --- | --- | --- |
| 1 | `enroll-r-a-i` | REQ/ARCH/IMPL + `semantic-tokens.yaml`; IMPL pseudo-code sidecar |
| 2 | `leap-impl-doc` | Align pseudo-code with landed code; note adjunct kb-import in REQ description or sibling token if promoted |
| 3 | `validate-suite` | `npm run test --prefix mcp-server`; full `test-all` step 7 `lint_stale_layout` |
| 4 | `citdp-persist` | Promote draft CITDP at verification |
| 5 | `close-out` | Handoff + traceable commit when sponsor scopes git |

**Tokens (build-plan):** `ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION`, `IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION`.

---

## Do next

`@refine-plan` (optional — scope locked) then **`@build-plan`** for TIED enrollment, LEAP, and verification gates.