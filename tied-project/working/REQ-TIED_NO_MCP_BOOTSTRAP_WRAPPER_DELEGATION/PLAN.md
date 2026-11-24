# Plan (add-feature): track the no-MCP bootstrap wrapper fix as a TIED feature

Proposed REQ token: `REQ-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION` (name to confirm at RESOLVE). Working folder on build: `tied-project/working/REQ-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION/`.

Mode: plan only. This leaf writes no product code, no RED tests, no TIED YAML and no commits. All items below are **proposed**, not done, except where a line says "executed".

## Context

You asked for a full TIED feature covering "the fixes to scripts already planned or executed".

- **Executed, uncommitted:** `bootstrap_without_mcp.sh` and `bootstrap_without_mcp.cmd` now call `tied-install` instead of the retired `copy_files.sh` / `copy_files.cmd`. They were written during non-tied-build `docs-principles-batch-2`, which has no REQ, so the change has no traceability today.
- **Planned (same batch):** the five rewritten bundle docs, chiefly `tied-bundle/docs/using-tied-without-mcp.md`, which now documents the fixed wrappers.
- **Found while planning (regression):** my committed README edit `670ee44d` conflicts with `mcp-server/src/store-readme-structure.test.ts`. See "Scope item C".

## Refine: terms and intent (RESOLVE)

Vocab route: `tied-project/vocab/routing.md` → `tied-methodology.md` (bootstrap, `tied-install`, layered install). Terms to bold: **no-MCP bootstrap path**, **wrapper** (the two thin entry scripts), **retired entry point** (`copy_files`). No new vocab term is expected. Confirm at build.

Intent (stated, not inferred): the no-MCP path must work and must delegate to the single installer, so there is one install behaviour.

## Scope

**A. Wrapper fix (executed; needs REQ, test and records)**
- Files: `bootstrap_without_mcp.sh`, `bootstrap_without_mcp.cmd`.
- Behaviour: delegate to `tied-install.sh` / `tied-install.cmd`; no argument means `.`; next-steps text uses `tied-project/` and `tied-bundle/` paths.
- Verified earlier: `bash -n` passes; a run into a temp directory (path argument and no argument) exits 0 and creates `tied-project/` and `tied-bundle/`. The `.cmd` is unverified (macOS).

**B. Docs that describe the wrappers (executed, non-TIED plan `docs-principles-batch-2`)**
- Referenced here as affected docs only; the five docs keep their own plan and evidence. README "Work without MCP" (step 3) still names `bootstrap_without_mcp.sh` and needs a re-read against the fix.

**C. README structure contract (decided by you: change the contract)**
- `mcp-server/src/store-readme-structure.test.ts` requires `### Store workspace build` (in `REQUIRED_SUBSTRINGS` and `NORMATIVE_QUICK_START_H3`) and the substring `manual-mcp-acceptance`. `670ee44d` removed the subsection and both anchor links' target text.
- Verified: at `670ee44d~1` the README already linked `#manual-mcp-acceptance` (lines 48 and 356) but had no `id="manual-mcp-acceptance"` target. The test passed only because the substring appears inside link URLs. `docs/tied-experience/operator-lens.md` line 18 also links `README.md#manual-mcp-acceptance`, so that link was already dangling.
- Plan: (1) update the test: drop `### Store workspace build` from both lists. (2) Keep the anchor contract and make it true: add `<a id="manual-mcp-acceptance"></a>` under `### 2. Optionally enable the MCP server`, and point the two README links back to `#manual-mcp-acceptance`. This is narrower than changing the contract for the anchor, because REQ-TIED_STORE_README_MCP_MANUAL_ACCEPTANCE and its IMPL require that anchor and it repairs the operator-lens link. **Deviation to confirm:** you chose "change the contract"; I plan to change it for the removed H3 only and restore the anchor. Say so if you want the anchor contract dropped instead.
- **Verified at refine (read-only run):** `node --experimental-strip-types --test mcp-server/src/store-readme-structure.test.ts` fails on the README at HEAD with `missing substring: ### Store workspace build`. A script over the test's own lists shows exactly three missing items: `### Store workspace build` (also in `NORMATIVE_QUICK_START_H3`), `manual-mcp-acceptance`, and `#manual-mcp-acceptance`. `NORMATIVE_H2` and `PRESERVED_HEADINGS` are intact. This is the RED for scope item C.
- **Records that name the removed H3:** none. `### Store workspace build` appears only in the test file, so dropping it is a test-only change. No REQ or IMPL criterion mentions it (I had assumed `REQ-TIED_STORE_README_OPERATOR_DELIVERY_SPINE` and `IMPL-TIED_STORE_README_SECTIONS` did; they do not).
- **Records with stale wording after the H4→H3 demotion** (update through the tied-yaml MCP, never by hand): `ARCH-TIED_STORE_README_MCP_ONBOARDING` decision text ("Band 3 H4 Optionally enable the MCP server…") and the comment "edit README Band 3 H4" in `IMPL-TIED_STORE_README_MCP_MANUAL_ACCEPTANCE-pseudocode.md` line 16 (use `impl_detail_set_essence_pseudocode`). The `manual-mcp-acceptance` anchor stays in both records unchanged.

## Impact discovery (to complete at build)

Read at refine. Findings:

- **No record covers `bootstrap_without_mcp`.** The name appears in no REQ, ARCH or IMPL detail file (grep over `tied-project` and `tied-bundle` record directories), only in `tied-project/CHANGELOG.md` and a CITDP "unchanged_behavior" line. So scope item A needs its own trace: new REQ, and an ARCH/IMPL link. **Proposal:** attach the new REQ to the existing `ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM` (its decision already says "Platform entry points are thin shims only", which the fix satisfies) and add one small new IMPL with a `DELEGATE_NO_MCP_BOOTSTRAP` pseudocode block, instead of growing `IMPL-TIED_FILES`.
- **Pre-existing stale wording, not caused by this feature and not planned for edit here:**
  - `REQ-TIED_SETUP` criteria at lines 55, 57, 59 and 83 describe behaviour as `copy_files …`. The installer is now `tied-install`.
  - `ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM` line 12 says `tied-install.sh` execs `tools/bootstrap/copy-files.mjs`; it actually execs `tied-install-dispatch.mjs`.
  - `IMPL-TIED_FILES-pseudocode.md` lines 613–620 (`RUN_NEW_TIED_CLIENT_PIPELINE`) spawn a "copy_files entry".
  - Rewording requirement criteria is a larger traceability change. **Decision for you:** leave as recorded follow-ups (recommended), or widen this feature to correct them. I will not edit them unless you say so.
- Not found: any `copy_files`/`copy-files` use in `scripts/new-tied-client.*` or `tools/bootstrap/new-tied-client.mjs`. A comment in `scripts/build-commands.sh` (lines 231, 259) still says "copy-files"; comment-only.

**Depth and gate (recorded as proposals):** `profile_depth: minimal`, `gate_policy: advisory`, as for REQ-TIED_STORE_README_MCP_MANUAL_ACCEPTANCE. Rationale: small scripts, one README test, no runtime code. Confirm at build. The advisory `pre_implementation` gate cannot run yet because the tracker does not exist; run it right after the tracker copy at build.

## Plan outputs on build (leaf `add-feature` / `refine-plan`)

1. Copy a per-task tracker from `tied-bundle/docs/agent-req-implementation-checklist.yaml` to the working folder.
2. `PLAN.md` (this plan, refined), `test-strategy.md`, draft CITDP (`change-definition`, impact, `risk-assessment`, `test-strategy`), `evidence/session-handoff.md` § Plan execution steps.
3. REQ/ARCH/IMPL index and detail rows added or updated only through the tied-yaml MCP; then `tied_validate_consistency`.

## Test strategy (design only; no RED files in plan mode)

- **L1 wrapper (new test, e.g. `tools/bootstrap/lib/bootstrap-without-mcp-wrapper.test.mjs`):** read both scripts; assert they reference `tied-install`, do not reference `copy_files`, and pass `.` when called without arguments. **RED proof:** run the same test against `git show HEAD:bootstrap_without_mcp.sh` content and show it fails there; the scripts are already fixed in the working tree, so this is the only honest RED.
- **L2 integration:** run the `.sh` into a `mktemp -d` client (needs a built store) and assert `tied-project/` and `tied-bundle/`. Gate it like the other bootstrap integration tests so it skips when the store is not built.
- **L3 README contract:** RED is already confirmed (see scope C). After the test edit (drop `### Store workspace build` from both lists) and the anchor restore, it must pass. Command, taken from `IMPL-TIED_STORE_README_MCP_MANUAL_ACCEPTANCE-pseudocode.md`: `node --import tsx --test mcp-server/src/store-readme-structure.test.ts` (Node 26 here also runs it with `--experimental-strip-types`). Also run the full `mcp-server` suite once (`npm test` in `mcp-server`, which builds first) because the README is read by other tests.
- **L4 links:** every `#anchor` in README and `docs/tied-experience/operator-lens.md` resolves (one-off checker, scratchpad).
- **L5 lint:** `lintStaleLayoutReferences` on the wrappers and `using-tied-without-mcp.md`; then `tied_validate_consistency` and `tied_project_lint`.
- **Baseline to record first:** `client-refresh-parity.test.mjs` already fails two cases at HEAD (Parity B: missing `tied/docs/LEAP.md`; gate test count 2 vs 1). Do not attribute them to this feature.

## Risks and open points

- **Process miss to record:** the README commit `670ee44d` was made without running `store-readme-structure.test.ts`, because the batch-1 regression search covered `tools/` and `mcp-server/packages/` but not `mcp-server/src/`. The batch-2 plan has the same gap. Add `mcp-server/src` to the regression search for every doc-batch.
- **Verified, no longer open:** `store-readme-structure.test.ts` fails at HEAD (three missing README items). Record the failing output as the RED for scope item C.
- **Open:** whether other tests read README or the five docs. Before build, search `mcp-server/src`, `mcp-server/test` and `tools/bootstrap` for `README.md` and `using-tied-without-mcp`; I have only searched `tools`, `mcp-server/packages` and `scripts` so far.
- **Costly choice:** removing a README subsection that a REQ-backed test names is a contract change. Your "change the contract" answer is recorded here as sponsor approval for the H3 removal only.
- **Unverified:** the `.cmd` wrapper (no Windows here).
- **Out of scope:** the Core seven docs, `processes.md`, and fixing the two pre-existing parity-test failures.

## Refine log (refine-plan pass 1)

- Ran read-only: the README structure test (fails, 3 missing items) and a script over its lists. Nothing was edited and nothing was committed.
- Corrected the earlier plan: no REQ/IMPL names `### Store workspace build`, so scope C touches the test plus two H4 wording records, not three records.
- Added: no record covers `bootstrap_without_mcp`, so A needs a new REQ plus one small IMPL, linked to `ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM`.
- Added: pre-existing `copy_files` wording in `REQ-TIED_SETUP`, `ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM` and `IMPL-TIED_FILES` is recorded as follow-up, with a decision for you.
- Not done: the tracker copy, the advisory `pre_implementation` gate, and `PLAN.md` / `test-strategy.md` / draft CITDP under `tied-project/working/`, because plan mode allows only this plan file. They are the first build steps.
- **`plan_phase: pre-implementation`.** Do next: `@build-plan`.

## Refine log (refine-plan pass 2, 2026-11-24)

- Read-only refine against `evidence/session-handoff.md` (end-of-session handoff) and the record state it reports. This pass does not repeat pass 1's items.
- **Plan is post-build, not pre-implementation.** Pass 1's "Do next: `@build-plan`" is stale. The handoff reports the REQ, IMPL, CITDP and tracker created, the `pre_implementation` gate allowed (inquiry step `not_applicable` under minimal depth), and the wrapper and README tests GREEN. Per the plan-build sequence rule, `plan_phase` moves to post-build and `Do next` is an optional `@close-out` only.
- **Sequence gap to record:** RED and GREEN ran before the `pre_implementation` gate was allowed. The handoff already reports this as out of order. It is not a plan failure.
- **Gate status conflict:** the handoff's close-out section says the machine `close_out` gate is "allowed", but the build-plan section says the `close_out` gate was "not run". Re-run `tied_checklist_gate_validate` (`phase: close_out`) before relying on either.
- **Scope C deviation confirmed (sponsor, 2026-11-24):** remove the `### Store workspace build` H3 and its test entries; keep the `manual-mcp-acceptance` anchor contract and restore the anchor under step 2.
- **Follow-ups still open, not in this feature:** `copy_files` wording in `REQ-TIED_SETUP`, `ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM` and `IMPL-TIED_FILES` (pass 1 decision, left as recorded follow-ups). P4, P5 and the Windows `.cmd` run stay open per the handoff.
- **Blocks this feature's commit:** P1 (24 unassigned working-tree files). This feature's own scope is the wrappers, the README contract test, the README edit, the tied-bundle docs batch, the tied-project renamed records and this folder. Exclude the unrelated streams.
- **Not done in this pass:** no edits to records or product files, no commit, no gate re-run. Plan mode allows only this file.

## Handoff

Next: optional `@close-out`, after the close-out gate is re-run and the scope C deviation is confirmed. Do not commit the working-tree changes (wrappers, five docs, `docs-principles-batch-2` folder) until the feature's close-out chooses the commit scope, and do not commit files that have no owner (P1).
