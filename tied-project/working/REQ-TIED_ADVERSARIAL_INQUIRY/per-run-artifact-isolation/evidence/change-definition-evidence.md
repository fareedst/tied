# change-definition

**Current:** `phase-{phase}/` is authoritative; `run_id` does not affect directory; snapshots overwritten; ledger appended.

**Desired:** When `phase` and `run_id` bound, persist under `phase-{phase}/run-{sanitized_run_id}/` with per-run ledger.

**CITDP:** [CITDP-REQ-TIED_ADVERSARIAL_INQUIRY-sliceQ.yaml](../CITDP-REQ-TIED_ADVERSARIAL_INQUIRY-sliceQ.yaml)