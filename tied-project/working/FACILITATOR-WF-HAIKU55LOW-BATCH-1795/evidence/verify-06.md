# Facilitator verification: 1795062259-wf-agentstream-wf-06-claude-claudehaiku55low
**WF:** PROMPT-WF-06
**HEAD:** `9c65c72916091200fd024fc254ac3676d9bd2f78`
**Date:** 2026-11-27

## npm test
```

✔ fresh bucket allows burst single consumes, then rejects (0.364834ms)
✔ refill: after 1s at rate 2, two more consumes succeed (0.056667ms)
✔ cap: idle time never raises tokens above burst (0.047916ms)
✔ rejection: over-limit tryConsume returns false and leaves available() unchanged (0.033333ms)
✔ oversized request: tryConsume(burst + 1) throws RangeError (0.134625ms)
✔ invalid tokens argument throws RangeError (0.063667ms)
✔ invalid config throws RangeError (0.065958ms)
✔ bucket starts full (0.031708ms)
✔ non-monotonic clock clamps elapsed time to zero (0.304792ms)
✔ no I/O: module sources import no fs, net, http, or fetch (0.246625ms)
✔ index re-exports TokenBucket (0.032125ms)
ℹ tests 11
ℹ suites 0
ℹ pass 11
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 249.179125
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:34:38.453Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
