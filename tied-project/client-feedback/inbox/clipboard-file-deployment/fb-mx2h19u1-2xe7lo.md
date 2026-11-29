# Mode B block_scope: nested SERVE sections vs single BLOCK in IMPL pseudocode sidecar

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx2h19ty-pbqdpd` |
| **type** | `methodology_improvement` |
| **created_at** | 2026-11-29T23:29:32.422Z |
| **occurred_at** | 2026-11-29T23:29:32.422Z |

## Witness description

Sponsor witness report (/feedback, conversation 2026-11-29).

Observation: tied_adversarial_inquiry_run with block_scope ["SERVE"] on IMPL-FETCH_SIGNED_SERVER returned STALE_BLOCK_NAME: "Procedure SERVE is not declared; available: PublishFetchPayload." Sidecar defines one BLOCK PublishFetchPayload with SERVE as an inner section, not a named BLOCK header.

Requested change (store/methodology): either expose sub-procedure names from pseudocode for block_scope, or document that block_scope must match BLOCK … headers only and require methodology pattern for multi-section IMPLs (split BLOCKs in sidecar). Tool error message should link to that doc.

Applies to: any client with publish+serve or validate+download in one sidecar.

Workaround used: block_scope [PublishFetchPayload] for server-only test file.
