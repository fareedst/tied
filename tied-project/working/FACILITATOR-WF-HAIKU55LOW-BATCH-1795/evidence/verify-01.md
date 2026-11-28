# Facilitator verification: 1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium
**WF:** PROMPT-WF-01
**HEAD:** `e110da7616da5521160af27152286954e213501d`
**Date:** 2026-11-27

## npm test
```
  ✔ minor and patch boundaries (0.030834ms)
✔ satisfies: numeric comparison at boundaries (0.184209ms)
▶ satisfies: comparator whitespace (D3, D8)
  ✔ trims leading and trailing whitespace on the comparator (0.040042ms)
  ✔ rejects whitespace between the operator and the version (0.024625ms)
  ✔ rejects whitespace inside the version (0.036167ms)
✔ satisfies: comparator whitespace (D3, D8) (0.41775ms)
▶ satisfies: invalid comparators throw TypeError, never return a boolean (D4, D9)
  ✔ rejects empty, whitespace-only, and operator-only comparators (0.081584ms)
  ✔ rejects a comparator whose version part is malformed (0.041917ms)
  ✔ error message names the bad input (0.029833ms)
✔ satisfies: invalid comparators throw TypeError, never return a boolean (D4, D9) (0.203667ms)
ℹ tests 19
ℹ suites 5
ℹ pass 19
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 112.728708
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:34:12.286Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
