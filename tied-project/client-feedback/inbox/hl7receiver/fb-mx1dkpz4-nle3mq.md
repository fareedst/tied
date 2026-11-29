# Consistency check does not parse references inside double-wrapped detail files

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx1dkpz3-lwc4xb` |
| **type** | `bug_report` |
| **created_at** | 2026-11-29T05:04:55.167Z |
| **occurred_at** | 2026-11-29T05:04:55.167Z |

## Witness description

Observation: tied_validate_consistency reported 2 detail-file reference issues while 90 REQ/ARCH files were double-wrapped; after unwrapping them it reported 5. Three dangling references were present in the originals and were not flagged. Expected: the check flags the double wrap itself. Witness: sponsor (hl7receiver client). Cause: not verified; inferred from the count change after conversion.
