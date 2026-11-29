# Mode B adversarial inquiry: accept PowerShell test files (.ps1)

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx18czdl-emetjv` |
| **type** | `feature_request` |
| **created_at** | 2026-11-29T02:38:56.025Z |
| **occurred_at** | 2026-11-29T02:38:56.025Z |

## Witness description

Mode B of tied_adversarial_inquiry_run rejects PowerShell test paths. Error: "Mode B test_path must be a supported Ruby Minitest (.rb), Go (_test.go), C# (.cs), or JavaScript/TypeScript test file". Client REQ-LARGE_PAYLOAD_FETCH has three IMPL blocks (IMPL-FETCH_BOUNDED_DOWNLOAD, IMPL-FETCH_POINTER_VALIDATION, IMPL-FETCH_INLINE_GATE) whose production code is Install-ClipboardFiles.ps1 and whose tests are tests/test-fetch-installer.ps1 (PowerShell 5.1, run on a Windows host). Those blocks cannot get Mode B evidence today. A Ruby wrapper around the suite was rejected as misleading evidence. Requested: a PowerShell test adapter for Mode B (.ps1 test files, with the same assertion-to-statement tagging used for C#), or a documented way to declare PowerShell tests as evidence.
