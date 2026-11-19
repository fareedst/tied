# Test strategy — REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**Primary proof:** New Tornhill compose slice contract test + Farley compose regression + `tied_validate_consistency` after R+A+I registration.

## refine-plan

| Check | Status |
| --- | --- |
| PLAN slices A–F | complete (2026-11-18) |
| CITDP wrapper (working) | complete |
| IMPL working pseudo-code sidecar | complete |
| `pseudocode_validate` gate_mode | **ok** on promoted sidecar (2026-11-18 build-plan) |
| `pre_implementation` gate | **ok** — REQ/ARCH/IMPL minted; contract tests green |

## build-plan — Slice E (Tornhill contract test)

**File:** `tools/bootstrap/lib/tornhill-ai-first-workflow-compose-slice.test.mjs` (**new**)

**Required markers on `tied-bundle/docs/farley-executable-spec-compose.md`:**

- `REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3`
- `REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3` (dual header regression)
- `## Inspectable boundary tests (Tornhill literacy)`
- `## E2E-as-design vs TIED test order`
- `## Protect tests in client repos`
- `adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md`
- `adamtornhill-ai-first-workflows-strategic-weapon.md`
- `ai-sdlc-atdd-software-factory-vs-tied.md`
- `dave-farley-spec-must-be-executable-vs-tied-agent-management.md`
- `not_measured`
- `tied_checklist_gate_validate`
- `PROC-TIED_DEV_CYCLE`

**Forbidden markers (anti-pattern):**

- `100% coverage` as mandatory TIED policy (Tornhill personal bar must not read as stdd gate)

**Checklist audit:**

- `tied-project/working/REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3/inspectable-boundary-operator-checklist.md` exists
- Checklist links compose guide + Tornhill comparison

## build-plan — Farley regression

**File:** `tools/bootstrap/lib/farley-executable-spec-compose-doc.test.mjs`

- Must remain green after dual REQ header (Farley marker set unchanged)

## build-plan — Slices A–D

| Slice | Assertion |
| --- | --- |
| A | Guide sections per markers above |
| B | Checklist minimum five rows |
| C | Tornhill analysis Phase 1 Implemented + REQ token in metadata |
| D | client-development-index Quick reads row |

## Close

- `tied_validate_consistency`
- `pseudocode_validate` IMPL gate_mode before `pre_implementation` retry