# Reading notes, v2 (hand-written; not generated)

Source: `RESULTS_v2.md` and `results_v2.json`, from `analyze_v2.py` under the frozen `analysis-spec-v2.md`. Output is byte-identical on rerun. Vocabulary hash matches v1.

## Verdict

All four checks still FAIL. The verdicts match v1, but the numbers moved, and some moves were caused by the rule changes, not by the corpus.

| Check | v1 | v2 | Verdict |
| --- | --- | --- | --- |
| Closed-set coverage, aggregate | 71.96% over 28 sidecars | 73.71% over 33 measured sidecars | FAIL |
| Closed-set coverage, minimum | 30.77% | 30.77% | FAIL |
| Type-token last-quartile new share | 11.21% | 11.21% (unchanged, as expected) | FAIL |
| Structural conformance, aggregate | 47.5% (19 of 40) | 60.0% (39 of 65) | FAIL |
| Cross-run stability | 16 of 35 flagged | 11 of 21 measured units flagged, 14 unmeasured | FAIL |

The v2 verdicts don't depend on how unmeasured sidecars are scored. Measured-only numbers already fail every threshold: no measured sidecar reaches 95% coverage, and measured conformance is 60%, well under 90%.

## What changed, and why

- **Bulleted contracts now measured (D1, rule 1).** Five of the seven v1 zero-token sidecars now score tokens. Coverage in this dialect is 84.3%, higher than the column0 dialect's 76.8%. This dialect is also the one where the lead comment sits below the heading.
- **Lead below the heading accepted (D2 and D4, rule 2).** Blocks now pass C2 when their lead bullet sits under the `## NAME` heading. This accounts for most of the conformance rise from 47.5% to 60%.
- **Unmeasured sidecars now visible (D5, rule 6).** v1 dropped 7 zero-token sidecars silently. v2 names them. Twelve sidecars have no blocks under the frozen rules, and two have no tokens. Those counts are shown, not hidden.
- **Column0 numbers unchanged.** The 16 column0 sidecars give 40 blocks and 355 of 462 tokens in vocab, matching v1 exactly. That confirms the rule changes did not disturb the original dialect.

## Two formats the frozen spec does not measure

The spec defines three dialects, but the corpus has more.

1. **Flat bulleted blocks (RANGE_HMEP_AUTO_INGEST, RANGE_VERIFICATION_RECEIPT_ASSIST).** These use `## UPPER_SNAKE` headings, but the contract is bare `- PRE:` and `- POST:` lines with no `- Contract:` line. The rule for a contract region never starts, so the sidecar scores zero tokens. These two are unmeasured for coverage under D5.
2. **Comment-headed sidecars (12 sidecars, for example AGENTSTREAM_DISPOSABLE_TAG, MODEL_EFFORT, READOUT_GRADING_RATIONALE).** Their structure is `#` comment headers with no `procedure` and no `## UPPER_SNAKE` blocks. They have tokens, so they count for coverage, but they have no blocks. They are unmeasured for conformance under D5.

Neither format is a parser fault. Both are gaps in the frozen spec. Fixing them means defining a new dialect, which is a new freeze, not a tweak.

## Gap table (no verdict effect)

The top out-of-vocab tokens are `Contract` (57 occurrences across 21 sidecars), `PROCEDURE` (31 across 10), `EMIT` (11 across 10), `SET` (7 across 4), `ASSERT` (6 across 3), and `WRITE` (5 across 3). The first two are structural labels. The rest are step verbs the documented grammar does not list. `Contract` rose from 38 in v1 to 57 in v2 because the bulleted contracts are now scored, and each one carries a `- Contract:` label.

## Hand checks (independent)

- **EVALUATION_GUIDE (bulleted):** hand-counted 18 tokens, 15 in vocab. Blocks: PATH_CONSTANT passes; CONTRACT_TEST and GUIDE_AUTHORING fail C4 (no EFFECTS line). Script matches on all three.
- **Column0 and comment-headed sidecars, awk recount:** PHASE_HANDOFF_GATE 28 total / 20 in; MINIMAL_CHECKLIST_PLAYBOOK 10 / 7; READOUT_GRADING_RATIONALE 21 / 15; DISPOSABLE_GATE_ALIGNMENT 26 / 18. All match the script.

## Caveats

- **Stability is thinner.** It now covers 21 measured units, not 35. The means are computed over those 21, so the flag count is not directly comparable to v1's 16 of 35.
- **Curve is the same.** The curve rule was not changed and does not depend on the sidecar dialects, so its result is identical to v1. That is a sanity check, not new evidence.
- **Gitignore.** The v2 folder is git-ignored (Q2 default), so the v1 folder being outside `git status` is expected. I wrote only to the v2 folder and read `results.json` from v1.

## Suggested next step

A v3 spec, frozen before it runs, that:
1. defines the flat-bulleted layout (contract = bare `- PRE:/POST:/EFFECTS:` lines under a `## UPPER_SNAKE` block) so RANGE_HMEP and RANGE_VERIFICATION are measured;
2. defines blocks for the comment-headed layout, or states that it has no blocks and is measured for coverage only;
3. decides whether the step verbs (EMIT, SET, ASSERT, WRITE, ENDIF, AFTER, PROCEDURE) stay as a documented gap or get a separate vocabulary freeze.
