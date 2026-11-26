# Test strategy: wf-vocab-structure-analysis

No RED test files are written in plan mode. The strategy is verified at build time.

| Check | Method | Pass condition |
| --- | --- | --- |
| Vocab set frozen | Read the frozen vocab file | Exists before the analysis runs; each entry cites its source line |
| Corpus counts exact | Script count per artifact type | Counts recorded in RESULTS.md, with the difference from approximate counts |
| Determinism | Run the script twice | `results.json` identical |
| Per-file traceability | Spot-check rows | Every row has a source path that exists |
| Hand check | 5 random pseudocode sidecars, counted by hand | Hand counts match script rows |
| Threshold verdicts | Compare aggregates to fixed thresholds | Each check has pass or fail, with no edited thresholds |
| No TIED writes | `git status --short` | Only the slug folder changes (plus `.gitignore` if settled) |

Security note: the analysis reads only local repo files. Nothing is pushed or sent to an external service.
