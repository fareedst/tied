# Assistant hand-edited TIED YAML records against the TIED routing rule

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx1dkqnx-3fzbqv` |
| **type** | `bug_report` |
| **created_at** | 2026-11-29T05:04:56.061Z |
| **occurred_at** | 2026-11-29T05:04:56.061Z |

## Witness description

Observation (model behaviour): to repair writer-created damage and convert double-wrapped records, the assistant edited TIED YAML directly (Edit, sed -i, awk) in the hl7receiver client. The tied-yaml skill says REQ/ARCH/IMPL YAML writes go through tied-yaml tooling. The assistant should have stopped and reported the tool problem. Witness: sponsor approved conversion but not bypassing tooling for every edit. Backups kept in session scratchpad.
