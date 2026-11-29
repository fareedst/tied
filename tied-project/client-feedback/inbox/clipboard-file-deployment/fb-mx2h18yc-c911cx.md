# Mode B minitest adapter: missing evidenceBinding statement_tag (Ruby parity with C#/PowerShell)

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx2h18y6-msqis6` |
| **type** | `bug_report` |
| **created_at** | 2026-11-29T23:29:31.278Z |
| **occurred_at** | 2026-11-29T23:29:31.278Z |

## Witness description

Sponsor witness report (/feedback, conversation 2026-11-29, REQ-LARGE_PAYLOAD_FETCH Mode B hygiene r3). Contract: sponsor witnessed Mode B from a TIED client; treat as feedback for store self-improvement.

Observation: tied_adversarial_inquiry_run (policy advisory, block_scope PublishFetchPayload) on IMPL-FETCH_SIGNED_SERVER with tests/test-fetch-publisher.rb and tests/test-fetch-server.rb. Assertions carry trailing # S-nn tags; evidence refs show tags (e.g. minitest-104-assert_equal@S-17). Verdict UNRELIABLE with reliability findings "Evidence does not match the specified statement" and "Evidence order differs from the specified order" (not completeness-only).

Cause (store): mcp-server/src/adversarial-inquiry/minitest-adapter.ts resolves statement ids from tags but does not set evidenceBinding "statement_tag" or orderFromStatementId, unlike csharp-evidence-adapter.ts and powershell-evidence-adapter.ts. Tag-bound direction A in core.ts therefore uses the strict compare branch.

Requested change: minitest pushObservation parity—tagBound detection, evidenceBinding statement_tag, spec order from S-nn, unit/fixture tests. Audit go-evidence-adapter.ts for the same gap.

Applies to: all TIED clients with Ruby Minitest Mode B.

Related: fb-mwzww6oe-eiwcy3, fb-mx0nem3a-5cwple (C# tag-bound fixes landed; Ruby not yet).
