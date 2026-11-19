# Test strategy — REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`

## refine-plan

| Check | Status |
| --- | --- |
| PLAN slices A–G | complete (2026-11-18) |
| CITDP wrapper | complete |
| IMPL working pseudo-code | complete |
| `pseudocode_validate` (working sidecar) | **ok** (2026-11-18 refine-plan) |

## build-plan — contract test

**File:** `tools/bootstrap/lib/plannotator-sponsor-review-plane-compose-doc.test.mjs` (**new**)

**Guide markers (`plannotator-sponsor-review-plane-compose.md`):**

- `REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3`
- `## Proof boundary`
- `## Scope slice`
- `## Plan hooks vs refine-plan`
- `## Inbox and tied_sponsor_questions`
- `## Dual MCP seam`
- `## Sharing and working artifacts`
- `## Pair-read`
- `## CITDP prompt`
- `## Anti-patterns`
- `plannotator-review-inbox-vs-tied-agent-management.md`
- `traefik-harness-platform-vs-tied-agent-management.md`
- `tied_checklist_gate_validate`
- `tied_config_get_base_path`
- `tied_sponsor_questions`
- `not_measured`

**Forbidden:**

- `/approve.*replaces.*tied_checklist_gate_validate/i`
- `/mandatory Plannotator in stdd/i`

**Taxonomy markers:**

- `Sponsor review plane (Plannotator compose)`
- `plannotator-sponsor-review-plane-compose.md`
- `REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3`
- Alphabetical index: `sponsor review plane`

**Checklist:** `sponsor-review-plane-operator-checklist.md` — ≥5 data rows + guide + comparison links.

**Comparison:** Phase 1 **Implemented** + REQ + compose link.

**Index:** Quick reads row with REQ token.

## Close

- `pseudocode_validate` on promoted IMPL sidecar
- `tied_validate_consistency` after YAML mint