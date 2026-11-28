# Facilitator verification: 1795285846-wf-agentstream-wf-03-claude-claudehaiku55low
**WF:** PROMPT-WF-03
**HEAD:** `6252d7e9844d685fa510ec0c8566c5c5a84c1f32`
**Date:** 2026-11-27

## npm test
```

> test
> node --import tsx --test 'src/**/*.test.ts'

✔ wired producer delivers each emitted message to the consumer in order (0.484625ms)
✔ consumer drops duplicate and replayed deliveries (0.075333ms)
✔ disconnect stops delivery to the consumer (0.044625ms)
✔ two wire() calls create independent subscriptions (0.039583ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 252.000167
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:34:22.872Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
