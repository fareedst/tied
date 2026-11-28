# change-definition — finding disposition

**Current:** `validateFindingDisposition` flags `finding_unresolved` when any ledger finding has `lifecycle: observed` ([checklist-validator.ts](../../../../mcp-server/src/checklist-validator.ts)). No MCP tool to transition lifecycle with hash-stable ledger append.

**Desired:** Replay effective lifecycle from finding + disposition JSONL lines; disposition tool binds `run_id` + `scope_hash` to phase activation; optional bulk for informational observed rows when gate snapshot is PASS.

**Success:** Client ParsePayload inquiry remains PASS; after disposition, verification gate no longer blocked on disposition-only `finding_unresolved` (per SC-DISP-* in CITDP).