# Facilitator verification: 1795056348-wf-agentstream-wf-07-claude-claudehaiku55low
**WF:** PROMPT-WF-07
**HEAD:** `a1c2d9d96ff6ccd3d013b7f7513fbc30a6eee4f0`
**Date:** 2026-11-27

## npm test
```

> test
> node --import tsx --test 'src/**/*.test.ts'

▶ loadConfig
  ✔ override takes precedence over defaults (0.442291ms)
  ✔ keeps the default when the key is absent from the override (0.045416ms)
  ✔ keeps the default when the override value is undefined (0.034833ms)
  ✔ explicit null replaces the default with null (0.031334ms)
  ✔ non-null override values replace defaults (0.037916ms)
  ✔ does not mutate the defaults or override inputs (0.060375ms)
✔ loadConfig (1.054875ms)
ℹ tests 6
ℹ suites 1
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 327.128333
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:34:43.684Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
