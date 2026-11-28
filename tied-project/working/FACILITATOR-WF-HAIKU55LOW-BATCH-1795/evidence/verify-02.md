# Facilitator verification: 1795373406-wf-agentstream-wf-02-claude-claudehaiku55low
**WF:** PROMPT-WF-02
**HEAD:** `9521f53d10c4dfd464b98a8d8f6865afdcbaf321`
**Date:** 2026-11-27

## npm test
```
✔ AC9: a line is written before the input stream ends (2.89ms)
✔ splitter yields complete lines split on LF only (0.771ms)
✔ splitter does not yield an extra empty line for a trailing LF (0.050375ms)
✔ splitter yields no lines for empty input (0.034166ms)
✔ splitter keeps an empty line for a double LF (0.0305ms)
✔ splitter strips exactly one trailing CR per line (0.036166ms)
✔ splitter keeps an interior lone CR (0.0395ms)
✔ splitter joins a line split across chunks (0.035667ms)
✔ splitter keeps a CR at a chunk boundary paired with the following LF (0.0325ms)
✔ deduper accepts the first occurrence and rejects repeats (0.06275ms)
✔ deduper compares exactly: case and trailing spaces are distinct (0.060084ms)
✔ deduper treats the empty line as an ordinary line (0.035041ms)
ℹ tests 21
ℹ suites 0
ℹ pass 21
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 448.731333
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:34:17.674Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
