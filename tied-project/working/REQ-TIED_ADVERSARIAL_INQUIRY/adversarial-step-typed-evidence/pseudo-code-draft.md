# Pseudo-code draft — adversarial step typed evidence

[IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT] [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [REQ-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]

## VALIDATE_TYPED_STEP_EVIDENCE

```
PRE: depth_tier in {integrated, strict_candidate}; tracker steps loaded
FOR each completed step slug in SLUG_TYPED_EVIDENCE_CONTRACTS
  REQUIRE evidence_refs contain valid record per required kind
  derivation_record: sidecar_not_read, disjoint session ids, req_ids, arch_ids, derived_cases
  negative_control_record: detector_id, control_input, must_fail, observed_result
  reviewer_disposition: finding_id, reviewer, rationale, accepted_risk_expires_at
  command_evidence: exit_code or manifest_ref or no_mutation_rationale
POST: advisory diagnostics missing_typed_evidence:{slug}:{kind} when gate_policy advisory
EFFECTS: strict_candidate gate_policy promotes typed diagnostics to blocking
```

## BULK_INFORMATIONAL_OBSERVED_ONLY

```
PRE: bulk.mode == informational_observed
IF hasObservedNonInformationalFindings(ledger)
  RETURN error BULK_NON_INFORMATIONAL_OBSERVED
targets := collectObservedInformationalFindingIds(ledger)
POST: append disposition lines for informational observed only
```