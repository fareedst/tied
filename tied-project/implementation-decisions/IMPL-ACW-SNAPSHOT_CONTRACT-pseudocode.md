# [IMPL-ACW-SNAPSHOT_CONTRACT] [ARCH-ACW-SNAPSHOT_MODEL] [ARCH-ACW-REVISION_CONSISTENCY] [REQ-ACW-SNAPSHOT] [REQ-ACW-PRESENT_TRUTH] [REQ-ACW-SECURITY] - Top-level: build a read-only snapshot object with identity, context, facts, workflow, pending, errors, and version; each fact carries provenance.
PROCEDURE BuildSnapshot
  INPUT: app_identity, active_context, committed_state, pending_items, error_items
  OUTPUT: snapshot { snapshot_id, version, freshness, consistency_boundary, facts, workflow, pending, errors, detail_queries }
  PRE: committed_state is readable; no business operation is invoked
  POST: every fact has source, observed_at, and status
  EFFECTS: none (read-only)
  FAILURE_MODES: StateUnreadable
  TERMINATION: total
  # [REQ-ACW-PRESENT_TRUTH] [ARCH-ACW-REVISION_CONSISTENCY] - Each fact is tagged confirmed, provisional, stale, missing, or unknown; inferred facts carry their basis.
  FOR EACH field IN committed_state
    fact <- { value: field.value, source: field.source, observed_at: now(), status: classify(field) }
  # [REQ-ACW-SECURITY] - Sensitive fields are removed or redacted before the snapshot leaves the boundary.
  facts <- redact_sensitive(facts)
  # [ARCH-ACW-SNAPSHOT_MODEL] [REQ-ACW-SNAPSHOT] - Snapshot is compact; large sets are referenced by detail query, not inlined.
  RETURN snapshot
