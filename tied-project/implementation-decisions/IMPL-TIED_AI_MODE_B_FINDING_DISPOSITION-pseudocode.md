# IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION essence pseudo-code

<!-- [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION] [ARCH-TIED_AI_MODE_B_FINDING_DISPOSITION] [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION]
How: append-only disposition on phase finding-ledger.jsonl; replay drives VALIDATE_FINDING_DISPOSITION. -->

```
REPLAY_EFFECTIVE_FINDING_LIFECYCLE(ledger_text)
  # [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT] [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION]
  # How: last disposition line per finding id sets effective lifecycle for gate replay.
  Contract:
  INPUT: finding-ledger.jsonl text
  OUTPUT: map finding_id -> lifecycle
  POST: finding lines seed observed; disposition lines override
  TERMINATION: total

APPLY_FINDING_DISPOSITION(input)
  # [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION] [REQ-TIED_ADVERSARIAL_INQUIRY] [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION]
  # How: tied_adversarial_inquiry_finding_disposition_apply MCP tool; returns activation_patch artifact_hashes.
  Contract:
  INPUT: repository_root, request_token, phase, run_id, scope_hash, dispositions or bulk informational_observed
  PRE: ledger exists; targets are lifecycle observed; non-bulk accepted requires sponsor_ref
  DATA: optional accepted_risk_expires_at ISO8601 on disposition line; bulk adds gate_snapshot_id
  OUTPUT: artifact_hash, disposition_line_count, activation_patch
  FAILURE_MODES: INVALID_BINDING, UNKNOWN_FINDING_ID, NOT_OBSERVED, BULK_GATE_MISMATCH, SPONSOR_REF_REQUIRED
  EFFECTS: append-only write finding-ledger.jsonl
  TERMINATION: total

VALIDATE_FINDING_DISPOSITION(gate_result, finding_ledger, gate_policy)
  # [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT] [IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT] [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION]
  # How: unresolved when replay still has lifecycle observed or gate UNRESOLVED/warn; accepted_risk_expired advisory when expiry passed.
  Contract:
  INPUT: gate_result, finding_ledger, gate_policy
  POST: replay effective lifecycles before finding_unresolved; expired accepted_risk_expires_at emits advisory only
  TERMINATION: total
```