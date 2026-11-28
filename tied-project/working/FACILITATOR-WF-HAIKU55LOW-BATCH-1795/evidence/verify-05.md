# Facilitator verification: 1795115550-wf-agentstream-wf-05-claude-claudehaiku55low
**WF:** PROMPT-WF-05
**HEAD:** `298cec1154b50a7175f5c903f82adb62cf4a3d2d`
**Date:** 2026-11-27

## npm test
```
  ✔ zero-byte and whitespace-only input throw CsvNoHeaderError (0.133041ms)
  ✔ duplicate header throws CsvDuplicateHeaderError (0.049667ms)
✔ header handling (1.212125ms)
▶ row width
  ✔ short row fills trailing missing cells with empty strings (0.052542ms)
  ✔ long row throws CsvColumnCountError with the 1-based line number (0.106334ms)
✔ row width (0.2275ms)
▶ quoting and line endings
  ✔ quoted commas, doubled quotes, and embedded newlines parse per RFC 4180 (0.067917ms)
  ✔ CRLF and LF produce identical output (0.036417ms)
  ✔ blank lines are skipped; unterminated quote throws CsvParseError (0.057333ms)
✔ quoting and line endings (0.517167ms)
ℹ tests 10
ℹ suites 3
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 260.261792
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:34:33.289Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
