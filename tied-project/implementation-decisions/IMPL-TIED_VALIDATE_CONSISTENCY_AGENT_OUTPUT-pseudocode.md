# [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] Presentation profiles for tied_validate_consistency MCP transport.

Grammar-Version: v2

## Profile normalization

- [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] How: map MCP inputs to internal profile enum without changing validateConsistency ok semantics.
procedure NORMALIZE_CONSISTENCY_REPORT_PROFILE:
  Contract:
    INPUT: report_profile optional, report_format optional legacy alias
    PRE: true
    OUTPUT: ConsistencyReportProfile on success or error invalid_profile
    POST: on success report_profile wins over report_format when both set
    FAILURE_MODES: invalid_profile
    EFFECTS: pure
  IF report_profile set THEN RETURN report_profile
  IF report_format is agent THEN RETURN agent_summary
  IF report_format is full THEN RETURN full
  RETURN agent_summary

## Agent summary compaction

- [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] How: issue-only body from full ConsistencyReport; drop index_tokens; preserve ok and issue identity.
procedure BUILD_AGENT_SUMMARY_FROM_FULL:
  Contract:
    INPUT: full ConsistencyReport from validateConsistency
    PRE: engine already computed ok semantics
    OUTPUT: AgentSummaryReport v2 sections
    POST: issue parity with full report identity
    FAILURE_MODES: none
    EFFECTS: pure
  BUILD issue_counts from section lengths
  FILTER detail_files to rows with ref_issues, error, or missing file
  FILTER pseudocode to rows with ref_issues or missing_token_comments
  OMIT index_tokens
  ADD index_token_summary counts

## Ordered v2 JSON text

- [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] How: insertion-ordered keys for MCP text (not prettyCanonicalJson sort).
procedure SERIALIZE_AGENT_SUMMARY_V2:
  Contract:
    INPUT: agent summary sections and tail metadata
    OUTPUT: JSON string
    PRE: sections built from full report
    POST: first key schema_version; last key rerun
    EFFECTS: pure
  ORDER head keys then body then tail keys per PLAN contract
  RETURN JSON string

## Spill path

- [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] How: agent_summary_spill requires report_out_path under project root; write canonical full report atomically.
procedure WRITE_FULL_REPORT_SPILL:
  # [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT]
  Contract:
    INPUT: report_out_path, full ConsistencyReport
    PRE: profile is agent_summary_spill
    OUTPUT: spill path and sha256 digest
    POST: spill file bytes equal prettyCanonicalJson full
    FAILURE_MODES: missing_path, path_escape, io_error
    EFFECTS: IO
  RESOLVE path under getBasePath sandbox like resolveDetailFileUnderBase
  WRITE atomic tmp rename