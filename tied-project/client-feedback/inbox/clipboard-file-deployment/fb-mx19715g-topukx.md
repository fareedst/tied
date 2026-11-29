# PowerShell evidence adapter: statement_tag binding for Mode B tag-bound matching

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx19715b-249k03` |
| **type** | `feature_request` |
| **created_at** | 2026-11-29T03:02:17.999Z |
| **occurred_at** | 2026-11-29T03:02:17.999Z |

## Witness description

Request: the PowerShell evidence adapter should emit tag-bound observations, as the C# adapter does (evidenceBinding "statement_tag"). Today powershell-evidence-adapter.ts never sets evidenceBinding, so every PowerShell case takes the strict branch in compareDirection (core.ts). The strict branch requires the observation kind and value text to equal the statement's, and the order to equal the file position. The pseudocode parser always assigns kind "behavior", while refusal cases are observed as "failure". Result: every PowerShell case is flagged "Evidence does not match the specified statement" and "Evidence order differs", whatever the spec wording or test order. Client REQ-LARGE_PAYLOAD_FETCH is affected: three installer IMPL blocks (IMPL-FETCH_POINTER_VALIDATION, IMPL-FETCH_INLINE_GATE, IMPL-FETCH_BOUNDED_DOWNLOAD) use tests/fetch/*.ps1 with trailing "# S-nn" call-site tags, which the adapter already resolves to statement ids. Requested: set evidenceBinding "statement_tag" for tag-bound PowerShell call sites, with kind class derived from the call (Test-Refusal = refusal, Write-CaseResult = outcome), so the existing tag-bound rules apply. Verified on the client: tag resolution works (evidenceRefs carry @S-nn); only the binding and kind rule are missing.
