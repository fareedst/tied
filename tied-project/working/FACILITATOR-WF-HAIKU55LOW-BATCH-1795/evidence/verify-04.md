# Facilitator verification: 1795115816-wf-agentstream-wf-04-claude-claudehaiku55low
**WF:** PROMPT-WF-04
**HEAD:** `a91720dabf81aefcd6e025b5dd38497dc38f0383`
**Date:** 2026-11-27

## npm test
```
✔ AC-6: main returns 2 and writes an I/O error to stderr for a missing source directory (0.128ms)
✔ AC-7: no colocated test source reads live project indexes (0.609625ms)
✔ AC-4: compare classifies each occurrence as a match or an orphan (4.875917ms)
✔ AC-4: compare reports every occurrence of an orphan id, not one per unique id (0.0815ms)
✔ AC-3: parseIndex ignores blank lines and # comments, trims whitespace (0.598292ms)
✔ AC-3: parseIndex throws on a malformed line and names its line number (0.15225ms)
✔ AC-3: parseIndex rejects bare ids without the REQ- prefix pattern (0.055084ms)
✔ AC-5: formatReport prints MATCH/ORPHAN lines sorted by file then line, with summary (4.90925ms)
✔ AC-5: formatReport with no occurrences prints only the summary line (0.065125ms)
✔ AC-1: scanText finds bracketed markers and ignores bare ids (0.582041ms)
✔ AC-2: scanText reports 1-based line numbers, including repeats on one line (0.065208ms)
✔ scanDir scans fixture .txt files with file paths relative to the directory (0.506584ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 283.830709
```

## tied_validate_consistency
```json
DIAGNOSTIC: TIED_RUNTIME_IGNORED_SHELL_ENV: global path env ignored; use .cursor/mcp.json and ./tied-install.sh --refresh
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:34:28.078Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
