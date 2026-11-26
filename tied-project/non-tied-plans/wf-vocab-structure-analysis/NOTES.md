# Reading notes (hand-written; not generated)

Source numbers: `RESULTS.md` and `results.json` from `analyze.py`. The output is byte-identical on rerun.

## Verdict

All four checks FAIL under the frozen thresholds. The theory is not supported by this corpus at these thresholds. The closest call is the type-token curve, which misses by about 1 point.

| Check | Result | Verdict |
| --- | --- | --- |
| Closed-set coverage | 71.96% aggregate; min 30.77%; all 28 measured sidecars below 95% | FAIL |
| Type-token curve | last-quartile new share 11.21% (need < 10%) | FAIL |
| Structural conformance | 19 of 40 blocks pass (47.5%; need ≥ 90%) | FAIL |
| Cross-run stability | 16 of 35 sidecar units flagged | FAIL |

## What the failures say

- **The documented vocab is narrower than what is written.** Most out-of-vocab head tokens are not synonyms of documented keywords. They are verbs the sidecars use that the repo's IMPL grammar does not list: `Contract` (38), `PROCEDURE` (31), `EMIT` (11), `SET` (7), `ASSERT` (6), `WRITE` (5). A transform or optimizer built on the documented vocab would miss these.
- **Two conventions for the lead comment.** Some blocks put `# [IMPL-…]` as the first line inside the body. Others put a `- [IMPL-…]` bullet above the `procedure` line. The frozen rule C2 accepts only the first form. Most C2 failures are the second form, not missing lead comments. Whether both forms should count is a decision for a v2 rule.
- **Two sidecar dialects.** Seven sidecars (CURSOR_LIVE_SESSION_ORACLE, EVALUATION_GUIDE, FOUR_PHASE_HARDENING, IMPLEMENTATION_STACK, ORCHESTRATOR_PROCESS_LOG, RANGE_HMEP_AUTO_INGEST, RANGE_VERIFICATION_RECEIPT_ASSIST) have no `procedure` heads in column 0. Their contracts are bullet lines (`- Contract:` with `  - INPUT:` items). The frozen head-token rule skips bullets as prose, so these seven have zero measured tokens and zero measured blocks. The coverage verdict covers only the 28 measured sidecars. Those 28 already fail, so the verdict does not change if the seven are added, but the aggregate figures would move. This is a rule gap in the frozen spec, not a parser fault.
- **The curve is near the line, and the sidecars-only curve is worse.** All-text last-quartile new share is 11.21%. Sidecars alone are 18.43%. The PLAN.md and test-strategy prose adds a stable base of English, which makes the all-text curve look flatter.
- **Limited, but not closed.** Distinct types are 4,282 over 281,218 words (type-token ratio 0.0152). The vocabulary is small relative to the text, but it is not closed under the frozen vocab set.

## Corrections made during the build (all logged in `analysis-spec.md`)

1. **Tracker schema check (reported only).** First run returned 0 of 36 OK. The real value is quoted: `schema_version: "checklist-tracker.v1"`. The match was fixed to accept quotes, and the result is now 13 of 36 OK. The check feeds no verdict. The 36 is the number of trackers present, not of 41 working dirs.

No frozen threshold, vocab term, or verdict rule was changed.

## Verification done

- **Determinism.** Two runs give byte-identical `results.json` and `RESULTS.md`.
- **Hand check, 5 sidecars.** Independent awk recount of head tokens: PHASE_HANDOFF_GATE 28, SLIM_TRACKER_INTER_TURN 11, DISPOSABLE_GATE_ALIGNMENT 26, MINIMAL_CHECKLIST_PLAYBOOK 10, READOUT_GRADING_RATIONALE 21. All match the script's totals.

## Suggested next pass (not run here)

A v2 spec, frozen before it runs, that:
1. Adds the bulleted-contract dialect to the head-token rule, so all 35 sidecars are measured.
2. Decides whether the bullet lead comment satisfies C2.
3. Either extends the frozen vocab with the step verbs the sidecars use, or records them as a documented gap. The choice matters for what the result means. Extending the vocab after seeing the tail would be tuning.
4. Adds the FACILITATOR run outputs as a second corpus (Q1).
