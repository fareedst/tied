# Pseudo-code draft — build-plan copies into IMPL sidecars

**Tokens:** amend `IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT`, `IMPL-TIED_ADVERSARIAL_INQUIRY` (or new `IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION` if LEAP splits)  
**Not authoritative until** `resolve-pseudocode` + `pseudocode_validate` in `@build-plan`.

## REPLAY_EFFECTIVE_FINDING_LIFECYCLE

<!-- [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT] [REQ-TIED_ADVERSARIAL_INQUIRY] — How: derive gate disposition from append-only ledger. -->

```
REPLAY_EFFECTIVE_FINDING_LIFECYCLE(ledger_text)
  INPUT: finding-ledger.jsonl full text
  PRE: lines are valid JSONL adversarial-inquiry-finding.v1
  DATA: lifecycleById := empty map

  FOR each line in ledger_text (in file order):
    IF line.kind == finding THEN
      lifecycleById[line.finding.id] := line.finding.lifecycle  // default observed
    ELSE IF line.kind == disposition THEN
      lifecycleById[line.target_finding_id] := line.to_lifecycle
    ENDIF
  ENDFOR

  OUTPUT: lifecycleById
  TERMINATION: total
```

## VALIDATE_FINDING_DISPOSITION (amend)

```
VALIDATE_FINDING_DISPOSITION(gate_result, finding_ledger, gate_policy)
  DATA: lifecycleById := REPLAY_EFFECTIVE_FINDING_LIFECYCLE(finding_ledger)
  DATA: unresolved := any id in lifecycleById where value == observed

  IF gate_result.verdict == UNRESOLVED THEN
    diagnostics += finding_unresolved
  ENDIF
  IF gate_result.status == warn THEN
    diagnostics += warn_not_success
  ENDIF
  IF unresolved THEN
    diagnostics += finding_unresolved
  ENDIF

  // advisory policy: same diagnostics but ok=true with advisoryDiagnostics (unchanged envelope A5)
  POST: strict blocks on unresolved; advisory surfaces warn-level gaps only
```

## APPLY_FINDING_DISPOSITION

<!-- [REQ-TIED_ADVERSARIAL_INQUIRY] — How: sanctioned append-only disposition without breaking activation hash contract. -->

```
APPLY_FINDING_DISPOSITION(input)
  INPUT: repository_root, request_token, phase, run_id, scope_hash, dispositions | bulk
  PRE: ledger file exists for phase; activation receipt matches run_id + scope_hash
  DATA: ledger_path := resolve_phase_ledger(...)
  DATA: ledger_hash_before := sha256(read(ledger_path))
  DATA: lifecycleById := REPLAY_EFFECTIVE_FINDING_LIFECYCLE(read(ledger_path))

  FOR each disposition in expand(input):  // bulk expands to informational observed ids only
    PRE: lifecycleById[finding_id] == observed
    PRE: finding_id exists in ledger
    APPEND jsonl kind disposition with ledger_hash_before, run_id, scope_hash
    lifecycleById[finding_id] := disposition.to_lifecycle
  ENDFOR

  DATA: ledger_hash_after := sha256(read(ledger_path))
  OUTPUT: { ok: true, artifact_hash: ledger_hash_after, activation_patch }
  FAILURE_MODES: INVALID_BINDING, UNKNOWN_FINDING_ID, NOT_OBSERVED, BULK_GATE_MISMATCH
  EFFECTS: append-only write to finding-ledger.jsonl
```