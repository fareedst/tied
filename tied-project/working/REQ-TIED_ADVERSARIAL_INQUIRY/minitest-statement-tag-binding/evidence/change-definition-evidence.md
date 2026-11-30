# change-definition

| | |
| --- | --- |
| **Current** | Minitest adapter resolves tags to `statementId` (R1) but omits `evidenceBinding` and spec `order`; strict compareDirection A. |
| **Desired** | C# / PowerShell parity: `tagBound`, `evidenceBinding statement_tag` + `orderFromStatementId` when resolved `statementId !== lineLocalId`. |
| **Non-goals** | Core changes; new REQ; client spec LEAP; Go adapter in same slice. |
| **Tokens** | Amend REQ-TIED_ADVERSARIAL_INQUIRY, ARCH-TIED_ADVERSARIAL_INQUIRY, IMPL-TIED_ADVERSARIAL_INQUIRY. Cross-ref REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH (consumer). |