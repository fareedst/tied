# Client feedback capture — finding disposition

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx0t56kr-letiv3` |
| **store mirror** | `fb-mx0t6xh6-7hshg3` |
| **type** | `methodology_improvement` |
| **client path** | `clipboard-file-deployment/tied-project/feedback.yaml` |
| **ingested** | 2026-11-28 |

## Summary

Option C yields **verdict PASS** but **19 informational** findings remain `lifecycle: observed` in the phase ledger. Client verification/close-out cannot clear `finding_unresolved` without a sanctioned disposition path (no hand-edited ledger).

## Store hook (today)

`mcp-server/src/checklist-validator.ts` → `validateFindingDisposition` — any ledger line with `finding.lifecycle === "observed"` contributes `finding_unresolved`.

## Follow-on (not in Option C slice)

New store slice: finding disposition tool and/or informational exemption per client recommendation (`working_scope` placeholder in store `feedback.yaml`).