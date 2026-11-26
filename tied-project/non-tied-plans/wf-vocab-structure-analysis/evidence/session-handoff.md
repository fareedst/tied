# Session handoff: wf-vocab-structure-analysis

- **handoff_kind:** bootstrap
- **request_token:** wf-vocab-structure-analysis
- **prompt_type:** non-tied-refine
- **date:** 2026-11-26

## Plan execution steps

### Required

- [x] `freeze-vocab-set` — write the frozen vocab set with source citations.
- [x] `count-corpus` — exact counts per artifact type; record the difference from approximate counts.
- [x] `run-four-checks` — closed-set coverage, type-token curve, structural conformance, cross-run stability.
- [x] `write-results` — `RESULTS.md` and `results.json`, with threshold verdicts and deviant list.
- [x] `verify-build` — run the checks in `test-strategy.md`.

### Optional

- [ ] `followon-facilitator-corpus` — second pass over FACILITATOR run outputs (Q1).
- [ ] `citdp-record` — optional CITDP under this folder with `tied_tokens_new: []`.

### Recommendations

- Keep the thresholds fixed. Change them only by re-planning before the run (Q3).
- Settle the gitignore question (Q2) before the build step writes outputs.

### Changelog (this REQ)

- 2026-11-26 non-tied-refine: refined draft; corpus and evidence bar fixed by sponsor; Q1–Q3 accepted as open; thresholds accepted as proposed; slug folder created with PLAN.md, test-strategy.md, and this handoff.
- 2026-11-26 non-tied-refine (ask + safe defaults): Q1 later pass; Q2 git-ignored; Q3 thresholds kept; Q4 theory not recorded in vocab until verdict. Plan updated.
- 2026-11-26 non-tied-build: froze frozen-vocab.json and analysis-spec.md; wrote analyze.py; ran (all four checks FAIL); corrected tracker check (reported only); verified determinism and 5 hand-counted sidecars; wrote RESULTS.md, results.json, NOTES.md; added gitignore rule (Q2). Found 7 sidecars in a bulleted-contract dialect the frozen rule does not measure; logged as follow-up, not changed.
