# Per-run output folders for adversarial inquiry (mode project)

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx16xpys-g208y4` |
| **type** | `feature_request` |
| **created_at** | 2026-11-29T01:59:04.372Z |
| **occurred_at** | 2026-11-29T01:59:04.372Z |

## Witness description

Request per-run output folders for tied_adversarial_inquiry_run. Each run should write to adversarial-inquiry/run-<run_id>/ under the working request folder. Today the output path is keyed only by phase (adversarial-inquiry/phase-<phase>/), so a second run in the same phase overwrites gate-result.json and obligation-report.json, and cannot be compared with the first. The finding ledger is appended instead, which mixes results from different runs. Observed on REQ-CSHARP_DEPLOY_APP (three phases re-run, stored gate and obligation reports overwritten; no git copy because tied-bundle is gitignored) and on REQ-LARGE_PAYLOAD_FETCH (four IMPL blocks need four mode-project runs, and only the last survives). Requested: run-id-keyed directories, or an explicit output_dir argument, plus a per-run ledger.
