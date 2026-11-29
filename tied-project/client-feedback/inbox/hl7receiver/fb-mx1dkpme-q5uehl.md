# Detail loader and updater accept double-wrapped REQ/ARCH/IMPL files without error

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx1dkpmb-1eebla` |
| **type** | `bug_report` |
| **created_at** | 2026-11-29T05:04:54.707Z |
| **occurred_at** | 2026-11-29T05:04:54.707Z |

## Witness description

Observation: a detail file whose body repeats its token key (TOKEN: then "  TOKEN:" at two spaces) is loaded without error. loadDetail returns data[token], so the inner key is treated as a field; yaml_detail_update then merges and rewrites the file, and misplaced keys land at the wrong level or duplicate. Failure: after a yaml_detail_update on a double-wrapped REQ (REQ-IT26_PATIENT_COMM_OUTBOUND), yaml_detail_read showed criteria at top level and tied_adversarial_inquiry_run failed with MISSING_RECORD. Witness: sponsor (hl7receiver client). Cause: not verified end to end; inferred from reading mcp-server/src/detail-loader.ts (loadDetail, updateDetail). Workaround: hand conversion to single-wrapped form with backups (process issue; see separate report).
