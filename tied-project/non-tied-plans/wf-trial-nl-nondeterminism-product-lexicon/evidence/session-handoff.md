# Session handoff: wf-trial-nl-nondeterminism-product-lexicon

- **handoff_kind:** build
- **request_token:** wf-trial-nl-nondeterminism-product-lexicon
- **prompt_type:** non-tied-build
- **plan_phase:** post-build
- **date:** 2026-11-27

## Do next

Optional **`@non-tied-close`** if sponsor wants a scoped git commit.

## Plan execution steps

### Required

- [x] `bootstrap-slug` — slug folder, `analysis-spec.md`, handoff.
- [x] `field-inventory` — `evidence/field-inventory.json`.
- [x] `extract-readouts` — `extract_wf_trial_lexicon.py`; evidence JSON/JSONL frozen.
- [x] `write-analysis-doc` — `docs/agent-harness-evaluation/analysis/wf-trial-nl-nondeterminism-and-product-lexicon.md`.
- [x] `verify-repro` — double-run extractor; 10-readout spot audit (0 failures); no TIED YAML mutations.

### Optional

- [ ] `lemma-tokenization` — deferred (PLAN Q5).
- [x] `non-tied-close` — `89d284df` (WF NL slug + analysis doc).

### Recommendations

- Re-run extractor after new WF-11/WF-12 readouts appear.
- Add `Product REQ` row to the two parse-failure readouts if facilitators want full corpus coverage.

### Gate (pre_implementation)

- Refine: `tied_checklist_gate_validate` **allowed: true** (minimal depth).

### Changelog (this REQ)

- 2026-11-27 refine-plan: materialized slug; Q1–Q8; gate pass after CITDP adversarial block.
- 2026-11-27 non-tied-build: implemented `extract_wf_trial_lexicon.py`; 207 WF readouts mined (223 total readouts, 16 non-WF excluded); published analysis doc; verification green; `plan_phase` → `post-build`.
- 2026-11-27 non-tied-close: committed `89d284df`.