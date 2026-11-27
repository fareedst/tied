# Session handoff — REQ-WF_TRIAL_NL_PREDICTABILITY

**handoff_kind:** session  
**Date:** 2026-11-27  
**request_token:** REQ-WF_TRIAL_NL_PREDICTABILITY  
**prompt_type:** @handoff  
**plan_phase:** pre-implementation  

---

## Plan spine

| Item | Path / note |
| --- | --- |
| Linked PLAN | [../PLAN.md](../PLAN.md) |
| Cursor source | `/Users/fareed/.cursor/plans/wf_nl_predictability_bb4575ce.plan.md` |
| Program phase | add-feature approved (waves 1–4, advisory enforcement); **not** build-plan yet |
| Evidence analysis | [wf-trial-nl-nondeterminism-and-product-lexicon.md](../../../../docs/agent-harness-evaluation/analysis/wf-trial-nl-nondeterminism-and-product-lexicon.md) |
| Non-TIED study | [wf-trial-nl-nondeterminism-product-lexicon](../../../../tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/) — committed `89d284df` |

---

## Authoritative refs

| Ref | Path | Status |
| --- | --- | --- |
| PLAN | `tied-project/working/REQ-WF_TRIAL_NL_PREDICTABILITY/PLAN.md` | present |
| Tracker | `checklist-tracker.yaml` | **done** (refine-plan) |
| CITDP | `CITDP-REQ-WF_TRIAL_NL_PREDICTABILITY.yaml` | **done** |
| test-strategy | `test-strategy.md` | **done** |
| PLAN-refine-pass1 | `PLAN-refine-pass1.md` | **done** (canonical table frozen) |
| LEAP stack | REQ/ARCH/IMPL indexes | **done** (Planned) |

---

## Plan execution steps

**Last updated:** 2026-11-27 · **prompt_type:** @handoff · **PLAN:** ../PLAN.md

### Required

- [x] `materialize-tracker-citdp` — copy tracker template; draft CITDP + test-strategy per PLAN.
- [x] `refine-freeze-registry` — `@refine-plan`: canonical `REQ-*` per PROMPT-WF-01…12 with aliases from `extract-readout-stability.json`.
- [x] `leap-stack` — REQ/ARCH/IMPL indexes + detail + IMPL pseudo-code sidecar.
- [x] `wave1-product-req` — registry YAML, catalog column, resolver DIAGNOSTIC, readout Product REQ contract test.
- [x] `wave2-criteria-lint` — satisfaction-criteria-metric-lint + `tied_project_lint` advisory.
- [x] `wave3-readout-ambiguity` — readout built-section contract; WF-02/WF-07 RESOLVED_POLICY in agentstream batch.
- [x] `wave4-pseudocode-advisory` — `WF_TRIAL_PSEUDOCODE_ADVISORY` hook + bootstrap test.
- [x] `verify-reextract` — analysis doc follow-up; `tied_validate_consistency` (extractor re-run optional on next trial cohort).

### Optional

- [ ] `@add-feature` formal pass — if sponsor wants full gate receipts before refine.

### Recommendations

- Seed canonical registry from `tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/evidence/extract-readout-stability.json` (`distinct_product_req` + mode/aliases).
- Keep enforcement **advisory** unless sponsor opts into `WF_TRIAL_STRICT_PRODUCT_REQ=1`.

### Changelog (this REQ)

- 2026-11-27 @handoff: session continuity log; PLAN copied to working; tracker/CITDP not yet authored.
- 2026-11-27 add-feature (Cursor plan): waves 1–4 scope + advisory enforcement confirmed via AskQuestion.

---

## Environment

| Field | Value |
| --- | --- |
| workspace_root | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| TIED_BASE_PATH | `tied-project/` (store client) |
| execution_site | store |
| git policy | paste-only in @handoff; prior session commits `89d284df`, `524d4640`, `4496ea95` on main (unpushed count may vary) |

---

## Requirements and dependencies

| Token / item | Role |
| --- | --- |
| **REQ-WF_TRIAL_NL_PREDICTABILITY** | active (planned — not minted in indexes yet) |
| depth_tier | minimal |
| gate_policy | advisory |

**depends_on (design):** REQ-WF_TRIAL_PHASE_HANDOFF_GATE, REQ-WF_TRIAL_READOUT_GRADING_RATIONALE, REQ-PSEUDOCODE_GRAMMAR_V2_DEFAULT, REQ-PSEUDOCODE_STATIC_ANALYSIS  

**related completed:** non-TIED analysis slug `wf-trial-nl-nondeterminism-product-lexicon` (evidence baseline)

---

## Related and pending prior requests

| id | kind | status | blocks_current | evidence_link |
| --- | --- | --- | --- | --- |
| wf-trial-nl-nondeterminism-product-lexicon | non-TIED plan | **done** (post-build) | no | `tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/evidence/session-handoff.md` |
| wf-vocab-structure-analysis | non-TIED | done (v1 FAIL) | no | `RESULTS.md` in slug folder |
| REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT | REQ | post-build | no | `tied-project/working/REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT/` |

---

## Finished this session (thread)

| Item | Evidence |
| --- | --- |
| NL determinism analysis + extractor | commits `89d284df` (+ handoff `4496ea95`) |
| Prioritized interventions → add-feature plan | Cursor `wf_nl_predictability_bb4575ce.plan.md` |
| Working PLAN materialized | `tied-project/working/REQ-WF_TRIAL_NL_PREDICTABILITY/PLAN.md` |

---

## Completion signals

- **Machine close-out:** not_run (no REQ mint yet)
- **Process contract:** not_run
- **Adherence ledger:** not_run

---

## Do next

1. **`@close-out`** (optional) — verification gate, envelope, traceable commit when sponsor ready.
2. Re-run `extract_wf_trial_lexicon.py` after the next WF trial cohort to measure entropy delta on new readouts.
3. Spot-check disposable runs mint canonical stems (`DIAGNOSTIC` absent on match).

---

## Constraints

- Do **not** change turn-1 paste text in PROMPT-WF catalog blocks.
- Do **not** mass-rename historical readouts.
- New checks remain **advisory** (DIAGNOSTIC + contract tests) unless sponsor revises enforcement.
- No git commit from this @handoff unless sponsor asks separately.

---

## Repeatable verification (baseline)

```bash
python3 tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/extract_wf_trial_lexicon.py
# compare evidence/extract-readout-stability.json after each wave ships
```