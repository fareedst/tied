# Test strategy — REQ-TIED_BEND_PROOF_LAWS_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**Primary proof:** New Bend compose slice contract test + parent tests-checker regression + `tied_validate_consistency` after R+A+I registration.

## refine-plan

| Check | Status |
| --- | --- |
| PLAN slices A–G | complete (2026-11-18) |
| CITDP wrapper (working) | complete |
| IMPL working pseudo-code sidecar | complete |
| `pseudocode_validate` gate_mode | **ok** on working sidecar (2026-11-18 refine-plan) |
| `pre_implementation` gate | **pending** tracker + MCP mint |

## build-plan — Slice E (Bend contract test)

**File:** `tools/bootstrap/lib/bend-proof-laws-compose-slice.test.mjs` (**new**)

**Required markers on `tied-bundle/docs/tests-vs-checker-backed-claims.md`:**

- `REQ-TIED_BEND_PROOF_LAWS_WAVE3`
- `REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE` (dual header regression)
- `## Law files and productized proof gates (Bend literacy)`
- `## Fast checker loop vs TIED edit loop`
- `## AGENTS.md compose`
- `LAWS.bend`
- `PROOF.bend`
- `bend-lang-proof-laws-language-vs-tied-agent-management.md`
- `bend-lang-proof-laws-language.md`
- `anthropic-llm-formal-verification-vs-tied-agent-management.md` (pair-read)
- `dave-farley-spec-must-be-executable-vs-tied-agent-management.md` (pair-read)
- `Bend-reported`
- `not_measured`
- `tied_checklist_gate_validate`
- `tied_verify`
- `does not imply`

**Forbidden patterns (regex or substring):**

- `/mandatory Bend/i` in guide (as stdd policy)
- `/replaces.*tied_checklist_gate_validate/i`
- `bend-lang.com/` long pasted marketing blocks (stub policy)

**Checklist audit:**

- `tied-project/working/REQ-TIED_BEND_PROOF_LAWS_WAVE3/law-file-proof-class-operator-checklist.md` exists
- Checklist links compose guide + Bend comparison

**Citdp-policy audit (Slice F):**

- `citdp-policy.md` contains pointer to tests-checker § Law files or law-file proof class

## build-plan — Parent regression

**File:** `tools/bootstrap/lib/tests-checker-claim-compose-doc.test.mjs`

- Must remain green after dual REQ header (Anthropic marker set unchanged)

## build-plan — Slices A–D, F–G

| Slice | Assertion |
| --- | --- |
| A | Guide sections per markers above |
| B | Checklist minimum five rows |
| C | Bend analysis Phase 1 **Implemented** + REQ token in metadata |
| D | client-development-index Quick reads row |
| F | citdp-policy additive bullet |
| G | DOC evidence handoff optional |

## Close

- `pseudocode_validate` on promoted IMPL sidecar
- `tied_validate_consistency` after YAML mint