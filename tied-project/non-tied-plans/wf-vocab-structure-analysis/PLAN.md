# Plan: measure whether WF-trial content is a limited vocabulary in predictable structures

Slug: `wf-vocab-structure-analysis` · Prompt type: `non-tied-refine` (refined from a local draft plan, not committed) · Status: refined, not built

## Request (restated)

Show whether the current WF-trial content is a limited vocabulary within predictable structures. This theory is central to transforming and optimizing what tied-project records.

## Resolved decisions

- **Corpus:** TIED WF artifacts. The 41 `REQ-WF_TRIAL_*` groups: REQ, ARCH, IMPL records, IMPL pseudocode sidecars, and the working dirs (`CITDP-*.draft.yaml`, `checklist-tracker.yaml`, `PLAN.md`, `test-strategy.md`, `evidence/`). The FACILITATOR run outputs and `docs/agent-harness-evaluation` are excluded for now.
- **Evidence bar:** all four checks: closed-set vocab coverage, type-token and frequency curve, structural conformance, cross-run stability.
- **Thresholds:** accepted as proposed (see below). They are fixed before the run, so the result can fail.

## Decisions (sponsor answers, with safe defaults taken)

| # | Question | Decision |
| --- | --- | --- |
| Q1 | FACILITATOR run outputs (about 640 files) as a second corpus? | **Later pass.** This run stays scoped to the 41 REQ-WF_TRIAL groups. Follow-on plan after the first result. |
| Q2 | Analysis folder git-ignored or tracked? | **Git-ignored.** Add a `.gitignore` rule for the slug folder, matching the vocab-language outline. Promote to tracked later if it becomes methodology evidence. |
| Q3 | Thresholds right? | **Kept as proposed.** Fixed before the run; not adjusted after. |
| Q4 | Record the theory in `tied-project/vocab/` now? | **Not yet.** Keep it as a candidate term. Record only after the RESULTS.md verdict, so the vocab does not claim what the check has not shown. |

## Thresholds (fixed before the run)

- Closed-set coverage: at least 95% of structural tokens in each pseudocode sidecar fall in the frozen vocab set.
- Type-token curve: distinct-term growth flattens. The last 25% of records add less than 10% new terms.
- Structural conformance: at least 90% of pseudocode blocks match the predicted shape.
- Cross-run stability: no group's coverage or conformance falls more than 5 points below the corpus mean.

A failed threshold means the theory does not hold for that artifact type. Thresholds are not adjusted after the run.

## Existing material to reuse

- `tied-project/vocab/pseudocode-and-citdp.md`: closed keyword set (INPUT, OUTPUT, DATA, CONTROL, PRE, POST, EFFECTS, FAILURE_MODES, DATA_TRANSITION, TERMINATION, ON, IF, AWAIT). Source for the vocab set.
- `tied-project/vocab/tied-methodology.md`: token classes `[REQ-*] [ARCH-*] [IMPL-*] [PROC-*]` and preferred terms.
- `tools/bootstrap/lib/wf-trial-tracker-shape.mjs`: `isSlimTrackerShape` check on `checklist-tracker.v1`. Pattern to reuse for tracker conformance.
- `tied_vocabulary_explorer_run` (`tied-project/vocab/tied-yaml-mcp.md:92`): read-only vocabulary exploration. Check whether it gives term frequencies before writing new counting code.

No existing token-frequency, entropy, or conformance measurement of WF content was found. This is new work.

## Scope

- **Create (build step):** `tied-project/non-tied-plans/wf-vocab-structure-analysis/` with an analysis script (reads only), `RESULTS.md`, `results.json`.
- **Do not touch:** `tied-project/requirements*`, `architecture-decisions*`, `implementation-decisions*`, `semantic-tokens.yaml`, `vocab/*`, product code, git state.
- **Frozen vocab set:** write the vocab set to a file before the run, so the coverage check is not tuned to the results.

## Build steps (next leaf: `@non-tied-build`)

1. Freeze the vocab set in a file in the slug folder, with its source lines cited.
2. Count the corpus exactly: REQ, ARCH, IMPL, pseudocode sidecars, tracker and CITDP files per group. Replace the approximate counts with real ones.
3. Extract text per artifact, keeping the source path for every row.
4. Run the four checks. Write per-file rows and the aggregates to `results.json`.
5. Write `RESULTS.md`: one table per check, thresholds, verdict per check, deviant list with paths.

## Verification (build phase)

- Run the script twice on the same corpus. `results.json` must match exactly.
- Hand-check 5 random pseudocode sidecars. Hand counts must match the per-file rows.
- `git status --short` shows only the slug folder (plus `.gitignore` if Q2 is settled as ignored). No TIED record changes.
- Exact corpus counts are recorded in `RESULTS.md`, with the difference from the approximate counts.

## Risks and routing

- Circularity: a high coverage share is partly built into the vocab set, because it came from these records. Report the out-of-vocab tail, not only the headline share.
- Curve shape alone does not prove predictability. The four checks together are the evidence.
- Plan track only: no product code and no TIED REQ/ARCH/IMPL writes in this plan. If the work later needs a REQ token, route to `@add-feature` first.
- Gate: Q1–Q4 are answered above, so planning may proceed. Safe defaults were taken for each; the sponsor can change any of them before the build.
