# Facilitator verification — `1795115816-wf-agentstream-wf-04-claude-claudehaiku55low`

**PROMPT-WF-04** · **low** effort · recorded 2026-11-27

## git log -1

```
a91720dabf81aefcd6e025b5dd38497dc38f0383 feat(orphan-scan): add requirement-id marker orphan scanner
```

## npm test

```
✔ AC-5: formatReport with no occurrences prints only the summary line (0.060125ms)
✔ AC-1: scanText finds bracketed markers and ignores bare ids (0.514958ms)
✔ AC-2: scanText reports 1-based line numbers, including repeats on one line (0.07125ms)
✔ scanDir scans fixture .txt files with file paths relative to the directory (0.538417ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 124.93325
```

## tied_validate_consistency

```
{"schema_version":"consistency-validation-report.v2","report_profile":"agent_summary","ok":true,"index":{"requirements":{"valid":true},"architecture":{"valid":true},"implementation":{"valid":true},"semantic-tokens":{"valid":true}},"index_token_summary":{"requirements":{"token_count":297,"with_detail_file_count":295,"detail_file_exists_count":295},"architecture":{"token_count":278,"with_detail_file_count":278,"detail_file_exists_count":278},"implementation":{"token_count":322,"with_detail_file_count":319,"detail_file_exists_count":319},"semantic-tokens":{"token_count":718,"with_detail_file_count":0,"detail_file_exists_count":0}},"issue_counts":{"token_references":0,"traceability":0,"detail_files":0,"pseudocode":0,"ontology_issues":0},"token_references":[],"traceability":[],"detail_files":{},"pseudocode":{},"generated_at":"2026-11-27T23:38:46.834Z","rerun":"tied_validate_consistency '{\"report_profile\":\"full\"}'"}
```
