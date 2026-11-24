# PLAN — XY.AI Wave 3: agent credential scope (doc-only compose)

| Field | Value |
| --- | --- |
| request_token | REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3 |
| working_slug | REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3 |
| primary source | [XY.AI × TIED analysis](../../../docs/comparisons/xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md) |
| compose guide | [agent-credential-scope-compose.md](../../../tied-bundle/docs/agent-credential-scope-compose.md) |
| tracker | [checklist-tracker-refine.yaml](checklist-tracker.yaml) |
| depth_tier | minimal |
| gate_policy | advisory |
| methodology_surface_change_class | none |
| credential_names_in_scope | none (no production credentials touched by this build) |
| plan_phase | pre-implementation → implement (build-plan) |

## Scope

1. Compose guide (done in this build).
2. One names-in-scope line in `prompt-shared/tied-plan-prepare.md`, mirrored to `.claude/` and `.cursor/`.
3. Index row in `client-development-index.md` Quick reads.
4. Contract test `tools/bootstrap/lib/agent-credential-scope-compose-doc.test.mjs`.
5. Back-links: XY.AI Wave 2 §10/§11 and Wave 1 stub Notes; worked-examples in the three-wave template.

## Out of scope

Credential storage, rotation, or issuance; any enforced gate; matrix row; vendor adoption.

## Verification

- Contract test green; existing `breunig-*` tests unchanged.
- Mirrors identical (diff).
- `tied_validate_consistency` after YAML mints.
- Advisory `tied_checklist_gate_validate` (phase `pre_implementation`) recorded.
