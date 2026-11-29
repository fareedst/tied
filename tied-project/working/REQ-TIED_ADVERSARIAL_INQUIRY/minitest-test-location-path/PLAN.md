---
name: Minitest test location path (no double .rb)
overview: "Store-only fix: parseMinitestAssertions must format source.location from testCaseId without appending .rb when the Mode B test_path already includes the suffix (e.g. tests/test-fetch-server.rb.rb bug)."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/minitest-test-location-path
refine: complete
refine_plan: "2026-11-29"
plan_phase: post-build
depth_tier: minimal
gate_policy: advisory
amend_reqs: []
store_only: true
---

# PLAN — Minitest `source.location` path formatting

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/minitest-test-location-path/`  
**Artifacts:** [CITDP-Minitest-Location-Path.yaml](CITDP-Minitest-Location-Path.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md)

**Depth:** `minimal` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped (single-function adapter regression).  
**Plan process tools adjunct:** skipped.

**Advisory gate (`pre_implementation`, 2026-11-29):** `tied_checklist_gate_validate` → `allowed: false` — `missing_required_step:sub-adversarial-inquiry-pass`, `missing_adversarial_evidence_references`, `invalid_slug:refine-plan`. Expected for `depth_tier: minimal` store-only adapter fix; no integrated inquiry run required before RED. Proceed to `@build-plan` under advisory policy; do not hand-edit gate JSON.

---

## Sponsor intent (resolved)

| Item | Choice |
| --- | --- |
| Symptom | MCP / Mode B output prints test locations as `tests/test-fetch-server.rb.rb:line` |
| Ownership | **Store** — [`mcp-server/src/adversarial-inquiry/minitest-adapter.ts`](../../../../mcp-server/src/adversarial-inquiry/minitest-adapter.ts) only |
| Fix | Align Ruby adapter with JS/Go/C#: use `testCaseId` (full `test_path`) as the location file prefix; default `minitest.rb` when omitted |
| Hardening | If `testCaseId` has no `.rb` suffix (short id), append `.rb` once — never double when path already ends in `.rb` |
| LEAP | **Skip** unless `tied_validate_consistency` flags pseudo-code drift (no documented `` `${id}.rb` `` rule found) |
| New REQ | **No** — regression under existing [REQ-TIED_ADVERSARIAL_INQUIRY] Mode B minitest adapter |

---

## Problem

**Current:** `sourceLocation` inline logic appends `.rb` after every `testCaseId`:

```103:103:mcp-server/src/adversarial-inquiry/minitest-adapter.ts
      location: `${input.testCaseId ?? "minitest"}.rb:${index + 1}`,
```

**Input:** [`parseProjectTestEvidence`](../../../../mcp-server/src/adversarial-inquiry/project-orchestrator.ts) passes `testCaseId: testPath` where `testPath` is the manifest-declared file (e.g. `tests/test-fetch-server.rb`).

**Desired:** `tests/test-fetch-server.rb:4` (and siblings match JS adapter: `` `${base}:${line}` ``).

```mermaid
flowchart LR
  manifest["Mode B manifest test_path"]
  orchestrator["parseProjectTestEvidence"]
  minitest["parseMinitestAssertions"]
  obs["EvidenceObservation.source.location"]
  manifest --> orchestrator
  orchestrator -->|testCaseId| minitest
  minitest --> obs
```

---

## Scope

**In scope**

- `minitest-adapter.ts` — `sourceLocation(testCaseId, line, column)` helper
- `minitest-adapter.test.ts` — RED cases T-MINITEST-LOC-1 … T-MINITEST-LOC-3 per [test-strategy.md](test-strategy.md)
- Rebuild `mcp-server/dist` after GREEN

**Out of scope**

- Client repos (witness path name is illustrative)
- Other adapters (already correct)
- obligation-report / gate schema changes

---

## Build-plan sequence

1. RED **T-MINITEST-LOC-1** — `testCaseId: "tests/test-fetch-server.rb"` → location must not contain `.rb.rb`
2. RED **T-MINITEST-LOC-2** — omit `testCaseId` → prefix `minitest.rb:`
3. RED **T-MINITEST-LOC-3** (optional) — `testCaseId: "ValidatorTest"` → `ValidatorTest.rb:line`
4. GREEN — refactor adapter; no orchestrator change
5. `cd mcp-server && npm test -- src/adversarial-inquiry/minitest-adapter.test.ts && npx tsc -b`
6. Operator: restart TIED MCP; optional `tied_adversarial_inquiry_run` on minitest project

---

## Do next

**Built 2026-11-29.** Restart MCP; optional `@close-out` for commit.