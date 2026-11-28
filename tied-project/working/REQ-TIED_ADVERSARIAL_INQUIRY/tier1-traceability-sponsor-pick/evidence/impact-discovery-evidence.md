# impact-discovery — Tier 1 traceability sponsor_pick

## Touched artifacts (build-plan)

| Path | Change |
| --- | --- |
| `tied-project/requirements/REQ-TIED_SETUP.yaml` | `criterion_id` backfill (25 rows) |
| `tied-project/implementation-decisions.yaml` | `essence_pseudocode_path` on `IMPL-REQUEST_EVIDENCE_ENVELOPE` |
| Dogfood ledger | Rows `TS-AI-105`…`108` |
| Evidence | `evidence/wave1-rerun-evidence.md` (build-plan) |

## Code / test surface (indirect)

- `mcp-server/src/adversarial-inquiry/project-orchestrator.ts` — consumer only unless RED fixture added
- Existing tests: bootstrap/e2e referencing `REQ-TIED_SETUP` structure

## Out of scope

- Tier 2–3 REQ tokens from dogfood backlog
- `tied-bundle/` methodology REQ copies (read-only refresh path)