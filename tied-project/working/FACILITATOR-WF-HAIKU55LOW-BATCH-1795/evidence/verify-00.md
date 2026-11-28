# Facilitator verification: 1795812902-wf-agentstream-wf-01-claude-claudehaiku55low
**WF:** PROMPT-WF-01
**HEAD:** `aa700c5646b660d2ce290358dcebba3ffd630e02`
**Date:** 2026-11-27

## npm test
```

> test
> node --import tsx --test 'src/**/*.test.ts'

✔ bare version and = are exact equality (1.118667ms)
✔ relational operators at equal, one-below, and one-above boundaries (0.110083ms)
✔ multi-digit numeric ordering compares numbers, not strings (0.052125ms)
✔ leading v is accepted on the version and on the comparator operand (0.096208ms)
✔ malformed versions throw TypeError (0.374375ms)
✔ malformed comparators throw TypeError (0.222333ms)
✔ non-string arguments throw TypeError (0.085708ms)
✔ outer whitespace on the comparator is trimmed (0.074917ms)
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 139.806125
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":21,"with_detail_file_count":21,"detail_file_exists_count":21},"architecture":{"token_count":22,"with_detail_file_count":22,"detail_file_exists_count":22},"implementation":{"token_count":27,"with_detail_file_count":27,"detail_file_exists_count":27},"semantic-tokens":{"token_count":83,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:36:50.884Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
