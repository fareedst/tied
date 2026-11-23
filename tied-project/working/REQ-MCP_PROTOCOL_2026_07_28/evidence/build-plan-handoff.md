# build-plan handoff — REQ-MCP_PROTOCOL_2026_07_28

**Date:** 2026-11-22  
**plan_phase:** `pre-implementation`  
**Authority:** Implementation begins only after this handoff + `@build-plan` on linked PLAN.

## Resume prompt (copy for next chat)

```text
@build-plan tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/PLAN.md

Preflight: read tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/evidence/session-handoff.md
tied_config_get_base_path before any project YAML MCP write.

Scope locked: Phase 1 compat — 2026-07-28 + 2025-11-25 dual interop; no MRTR/subscriptions/Skills-over-MCP.
Slice A first: npm @modelcontextprotocol/sdk readiness (see evidence/sdk-readiness-receipt.md).
```

## Preflight checklist (build-plan)

| Step | Action |
| --- | --- |
| 1 | Read [session-handoff.md](./session-handoff.md) § Plan execution steps |
| 2 | Confirm `plan_phase: pre-implementation` matches [PLAN.md](../PLAN.md) frontmatter |
| 3 | `tied_config_get_base_path` — must resolve `.../stdd/tied-project` |
| 4 | Optional re-run `tied_checklist_gate_validate` `phase: pre_implementation` (receipt exists) |
| 5 | PRELOAD [tied-yaml-mcp.md](../../vocab/tied-yaml-mcp.md) before TIED YAML mint |

## Slice order (from PLAN)

| Order | Id | Summary |
| ---: | --- | --- |
| A | sdk-readiness | npm SDK spike; update sdk-readiness-receipt |
| PRE | tied-stack | REQ/ARCH/IMPL + essence_pseudocode via TIED MCP |
| B | protocol-constants | `SUPPORTED_MCP_PROTOCOL_VERSIONS`, server_info contract |
| C | http-dual-mode | stateful 2025-11-25 / stateless 2026-07-28 |
| D | stdio-dual-mode | initialize + `_meta` version paths |
| E | integration-smoke | `npm test`, `npx tsc -b` |
| F | vocab-outreach | one `tied-yaml-mcp` row; comparison phased back-link |

## SDK blocker (as of refine-plan)

- npm latest `@modelcontextprotocol/sdk`: **1.32.2**
- Do not claim 2026-07-28 conformance in README until Slice A clears.

## Test labels

`SC-MCP-DISCOVER`, `SC-MCP-DUAL-STDIO`, `SC-MCP-DUAL-HTTP`, `SC-MCP-SERVER-INFO`, `SC-MCP-UNSUPPORTED` — see [test-strategy.md](../test-strategy.md).

## Authoritative paths

| Artifact |
| --- |
| `tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/PLAN.md` |
| `tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/CITDP-REQ-MCP_PROTOCOL_2026_07_28.yaml` |
| `tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/checklist-tracker.yaml` |
| `tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/test-strategy.md` |
| `tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/gates/pre_implementation-2026-11-23T00-49-01-425Z.json` |
| `docs/comparisons/mcp-spec-2026-07-28-vs-tied-agent-management.md` |

## Do next

**`@build-plan`** linked to `tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/PLAN.md`