# change-definition

| | |
| --- | --- |
| **Current** | PowerShell adapter resolves tags to `statementId` but omits `evidenceBinding` and spec `order`; strict compareDirection A. |
| **Desired** | C#-parity `pushObservation`: `evidenceBinding statement_tag` + `orderFromStatementId` when `tagBound`. |
| **Non-goals** | Core changes; new REQ; client spec LEAP. |
| **Tokens** | Amend REQ-TIED_ADVERSARIAL_INQUIRY, ARCH-TIED_ADVERSARIAL_INQUIRY, IMPL-TIED_ADVERSARIAL_INQUIRY. Cross-ref REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH (consumer). |