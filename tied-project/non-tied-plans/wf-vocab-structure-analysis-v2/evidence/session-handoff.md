# Session handoff: wf-vocab-structure-analysis-v2

- **handoff_kind:** bootstrap
- **request_token:** wf-vocab-structure-analysis-v2
- **prompt_type:** non-tied-plan
- **date:** 2026-11-26

## Plan execution steps

### Required

- [x] `confirm-vocab-hash` — check `frozen-vocab.json` sha256 matches v1.
- [x] `write-v2-script` — copy `analyze.py` to `analyze_v2.py`; apply rule changes 1–6 in PLAN.md (D1–D5).
- [x] `freeze-v2-spec` — write `analysis-spec-v2.md`; record its sha256 in `results_v2.json`.
- [x] `run-v2-twice` — determinism check.
- [x] `hand-check-sidecars` — five sidecars, at least one bulleted.
- [x] `write-v2-results` — `RESULTS_v2.md`, `results_v2.json`, `NOTES_v2.md`, with the v1-vs-v2 table.
- [x] `gitignore-v2-folder` — add the rule matching v1.
- [x] `verify-build` — run the checks in `test-strategy.md`.

### Optional

- [ ] `followon-facilitator-corpus` — FACILITATOR run outputs as a second corpus (carried over from v1 Q1).

### Recommendations

- Read the v1-vs-v2 table before drawing conclusions. Verdicts may move because of D1 or D2 alone.
- Do not extend the vocabulary in this pass. A vocab change is a new plan with its own freeze (D3).

### Changelog (this REQ)

- 2026-11-26 non-tied-plan: v2 plan created from D1 (measure bullet contracts), D2 (either lead form satisfies C2), D3 (frozen documented vocab plus gap table). Baseline is v1, unchanged.
- 2026-11-26 non-tied-refine: added D4 (bulleted block and contract boundaries; below-heading lead accepted) and D5 (unmeasured sidecars FAIL their check), both taken as safe defaults. Rule changes now 1–6. Test strategy extended for the new rules.
- 2026-11-26 non-tied-build: vocab hash confirmed (05aa6e65…); froze analysis-spec-v2.md (spec sha 03f915b6…); wrote analyze_v2.py; ran twice (byte-identical); hand-checked 5 sidecars incl. bulleted EVALUATION_GUIDE; wrote RESULTS_v2.md, results_v2.json, NOTES_v2.md; gitignore rule added. All four checks FAIL, same verdicts as v1. Two sidecar layouts (flat bulleted, comment-headed) not covered by the frozen spec: logged as v3 follow-up, not changed.
