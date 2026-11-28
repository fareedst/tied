# Client IMPL `outcome` — ParsePayload (sponsor signed-off)

**Field:** `outcome: reject | accept | any` on each `adversarial_inquiry.specification` row in client `IMPL-CSHARP_PAYLOAD_PARSER`.

**Applied:** `clipboard-file-deployment/tied-project/implementation-decisions/IMPL-CSHARP_PAYLOAD_PARSER.yaml` (2026-11-28).

| Id | kind | outcome | Rationale |
| --- | --- | --- | --- |
| S-01 … S-19 | failure/behavior | **reject** | Rejection witnesses |
| S-03 | behavior | **reject** | NOT_JSON — behavior-kind row, rejection purpose (sponsor) |
| S-10 | behavior | **reject** | BAD_DESTINATION |
| S-16 | behavior | **reject** | NON_CANONICAL_BASE64 |
| S-20 | behavior | **accept** | Valid payload happy path; Throws@S-20 → reliability |
| S-21 | effect | **any** | No outcome contradiction; kind mismatch stays informational |

**Rule recap:** Only `accept` spec + `reject` observation (Throws) is verdict-driving; `reject` spec rows never trigger outcome contradiction.