# Test strategy: wf-vocab-structure-analysis-v2

No RED test files are written in plan mode. The strategy is verified at build time.

| Check | Method | Pass condition |
| --- | --- | --- |
| Vocab unchanged | sha256 of `frozen-vocab.json` vs v1 | Matches the v1 hash |
| Rules frozen | Read `analysis-spec-v2.md` | Written and hashed before the first v2 run |
| Corpus counts | Script counts per artifact type | Match v1 (36/36/36/35/41); any drift recorded |
| All sidecars measured | Count sidecars with ≥1 head token | 35 of 35 (v1 measured 28) |
| C2 dual form | Fixture: one in-body lead, one bullet lead above a `procedure` heading, one missing | Pass, pass, fail |
| C2 bulleted lead below heading | Fixture: `## NAME` then `- [IMPL-…]` first non-blank line | Pass (D4) |
| Contract boundary | Fixture: bulleted contract followed by a less-indented bullet, then a blank line, then a `## NAME` heading | Items after the less-indented line are not scored in that contract (D4) |
| Section label is not a block | Fixture: `## Model ref resolver` with no UPPER_SNAKE name | Not counted as a block (rule 5) |
| Unmeasured sidecar | Fixture: a sidecar with no head tokens | Listed as unmeasured; coverage check FAILs (D5) |
| Gap table includes `Contract` | Fixture bulleted sidecar | `Contract` appears in the gap table with its count |
| Determinism | Run v2 twice | `results_v2.json` identical |
| Hand check | Five sidecars, one bulleted, recounted independently | Hand totals match script totals |
| Gap table complete | Sum of gap-table counts | Equals total out-of-vocab head tokens |
| v1 untouched | `git status` on the v1 folder | No change |
| Verdicts | Compare aggregates to unchanged thresholds | PASS or FAIL for each check, no edited thresholds |

Security note: the analysis reads only local repo files. Nothing is pushed or sent to an external service.
