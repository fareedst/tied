# Analysis spec (frozen before run)

Read with `frozen-vocab.json` (vocab, head-token rule, thresholds). Both are frozen before `analyze.py` runs. `results.json` records the sha256 of `frozen-vocab.json` to show it did not change.

## Corpus (exact counts from the build step)

Paths are relative to `tied-project/`.

| Artifact | Match rule | Count |
| --- | --- | --- |
| REQ records | `requirements/REQ-WF_TRIAL*.yaml` | 36 |
| ARCH records | `architecture-decisions/ARCH-WF_TRIAL*.yaml` | 36 |
| IMPL records | `implementation-decisions/IMPL-WF_TRIAL*.yaml` | 36 |
| Pseudocode sidecars | `implementation-decisions/IMPL-WF_TRIAL*-pseudocode.md` | 35 |
| Working dirs | `working/REQ-WF_TRIAL*/` | 41 |

Earlier estimates in the plan were 41 REQ, 40 ARCH, and about 80 IMPL. The exact counts above replace them.

Grouping key: the suffix after the artifact prefix, such as `WF_TRIAL_MODEL_EFFORT`. A unit is one key. It collects every file that matches that key.

Text corpus per unit: the REQ, ARCH, and IMPL YAML files, the sidecar, and in the working dir `checklist-tracker.yaml`, `CITDP-*.draft.yaml`, `PLAN.md`, and `test-strategy.md`.

Deviation from the plan: `working/*/evidence/` is excluded from the text corpus. It holds machine receipts and JSON, and it is not authored content. Its presence is recorded only.

## Checks

1. **Closed-set coverage** (sidecars only). Head-token rule from `frozen-vocab.json`. Coverage per sidecar = in-vocab head tokens / all head tokens. Verdict PASS iff every sidecar is ≥ 95%.
2. **Type-token curve** (all text, per unit). Words = `[a-z][a-z0-9_]*` after lowercasing. Units are sorted by key. The last ceil(25% of units) are the last quartile. New share = distinct types in the last quartile that do not appear in earlier units, divided by total distinct types. Verdict PASS iff new share < 0.10. Also reported: type-token ratio. Descriptive only: the same curve over sidecars alone.
3. **Structural conformance** (pseudocode blocks). A block is one column-0 `procedure|function|block NAME` heading and its body up to the next heading. The block passes iff all four rules hold:
   - C1: NAME matches `^[A-Z][A-Z0-9_]*$`.
   - C2: the first non-empty line after the heading is a `# [IMPL-` lead comment.
   - C3: the block contains a line starting `Contract:`.
   - C4: the block's contract lines include lines starting `PRE:`, `POST:`, and `EFFECTS:`.
   Verdict PASS iff the aggregate pass rate ≥ 90%.
   Reported only, not in the verdict: per-file header checks (`# [IMPL-` first line, `Grammar-Version:` present), and the tracker `schema_version: checklist-tracker.v1` check.
4. **Cross-run stability** (per unit with a sidecar). Unit coverage and unit conformance are compared to the mean of the same metric over sidecar units. A unit is flagged if either metric is more than 5 points below its mean. Verdict PASS iff no unit is flagged. Units without a sidecar are listed as not applicable.

## Verdict rule

Each check gets PASS or FAIL. A FAIL means the theory does not hold for that check. Thresholds are not changed after the run.

## Output

- `results.json`: raw counts, presence matrix, per-file and per-block rows, the head-token tail counter, the curve, verdicts. No timestamps, so two runs give byte-identical output.
- `RESULTS.md`: generated from the same data. One table per check, the verdict, and the deviant list with paths.

## Corrections log (build step)

- **Tracker schema check (reported only).** First run matched an unquoted `schema_version: checklist-tracker.v1` and returned 0 of 36. The real value is quoted, so the match now accepts optional quotes. Result: 13 of 36. No verdict changed.
- **Corpus counts.** Replaced the plan's approximate counts with exact ones: REQ 36, ARCH 36, IMPL YAML 36, sidecars 35, working dirs 41.
- **Known rule gap, not changed.** Seven sidecars use a bulleted-contract dialect with no column-0 `procedure` heads. They have zero measured tokens and blocks under the frozen rules. See NOTES.md.
