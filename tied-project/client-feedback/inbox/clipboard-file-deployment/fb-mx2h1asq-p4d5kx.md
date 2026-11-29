# Mode B completeness: orphan statement-1..N alongside S-nn after pseudo sidecar tagging

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx2h1asm-kngvsn` |
| **type** | `bug_report` |
| **created_at** | 2026-11-29T23:29:33.670Z |
| **occurred_at** | 2026-11-29T23:29:33.670Z |

## Witness description

Sponsor witness report (/feedback, conversation 2026-11-29).

Observation: After PowerShell harness tags on Write-CaseResult lines, pointer validation run r3 verdict RELIABLE_INCOMPLETE with all S-01..S-12 covered; remaining completeness gaps only statement-1 through statement-6 (not S-nn ids).

Failure: sponsors interpret this as double obligation—tagged S-nn coverage plus legacy statement-N rows from pseudo parser.

Requested change: when sidecar uses [S-nn] tokens, completeness should target S-nn only OR auto-join statement-N to tagged lines (per core.test K1 intent). Document expected behavior.

Applies to: clients using *-pseudocode.md without full IMPL adversarial_inquiry.specification YAML.
