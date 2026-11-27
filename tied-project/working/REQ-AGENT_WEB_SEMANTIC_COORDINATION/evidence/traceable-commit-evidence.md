# Traceable commit evidence — REQ-AGENT_WEB_SEMANTIC_COORDINATION

- **VALIDATE (sub-vocabulary-sync):** tokens resolve; new glossary `tied-project/vocab/agent-web-semantic-coordination.md` routed from `vocab/routing.md` (row 2l). Not separately audited beyond token resolution.
- **Gates:** `tied_checklist_gate_validate` `close_out` allowed=true (minimal, advisory). Gate receipt persisted at `tied-bundle/working/REQ-AGENT_WEB_SEMANTIC_COORDINATION/gates/close_out-2026-11-27T16-19-40-048Z.json` (gitignored, regenerable).
- **Envelope:** `tied-project/working/REQ-AGENT_WEB_SEMANTIC_COORDINATION/evidence/request-evidence-envelope.v1.json`, validated `fail_on_error_gaps=true`, blocking_gaps=0, advisory_gaps=0. Built by `request_evidence_envelope_backfill` after the runner's build reported `not_applicable_receipt_missing` (minimal depth).
- **Not-applicable receipt:** `tied-project/working/REQ-AGENT_WEB_SEMANTIC_COORDINATION/evidence/not-applicable-receipt.v1.json` (covers `sub-adversarial-inquiry-pass`, minimal depth). Matches the gitignored pattern, so it is force-added with the envelope.
- **Git hygiene receipt:** `tied_git_hygiene` `plan_close_out`, `apply: false`. Its `committed_working_stage_candidates` listed the envelope; the receipt is included as above.
- **Upstream feedback capture:** N/A — spec-level slice; no client feedback receipt applies.
- **Excluded unrelated drift (not staged):**
  - `tied-project/working/DOC-*-COMPARISON/checklist-tracker-refine.yaml` (8 files)
  - `tied-project/working/REQ-PSEUDOCODE_AGENT_VOCABULARY/` (2 files)
  - `tied-project/working/REQ-TIED_SKILL_QUALITY_CONTRACT/checklist-tracker.yaml`
  - `tied-project/vocab/domain-references.md`
  Index diffs for `requirements.yaml`, `architecture-decisions.yaml`, `implementation-decisions.yaml`, and `semantic-tokens.yaml` contain additions only (0 deletions); all hunks belong to this REQ.
- **Known gap:** adherence ledger `thin_ledger` (score 20). No waiver recorded. Process grade band B (88).
