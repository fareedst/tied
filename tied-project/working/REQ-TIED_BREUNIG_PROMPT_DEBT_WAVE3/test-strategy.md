# Test strategy — REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**Primary proof:** Doc contract tests + MCM row test + `tied_validate_consistency` after R+A+I registration.

## refine-plan

| Check | Status |
| --- | --- |
| PLAN slices A–I + Appendix row 22 | complete (2026-11-22) |
| CITDP wrapper (working) | complete |
| IMPL working pseudo-code sidecar | complete |
| `pseudocode_validate` gate_mode | **ok** on working sidecar (2026-11-22) |
| `pre_implementation` gate | pending author-requirement (MCP mint) |

## build-plan — Slice A contract test

**File:** `tools/bootstrap/lib/breunig-prompt-debt-compose-doc.test.mjs`

**Required markers (minimum):**

- `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3`
- `## Proof boundary`
- `## Scope slice`
- `## Symptoms catalog`
- `## RED before prompt expansion`
- `## Pseudo-code vs prose prompts`
- `## Skill size audit`
- `## Pair-read`
- `## CITDP prompt`
- `## Anti-patterns`
- `dbreunig-prompt-debt-vs-tied-agent-management.md`
- `farley-executable-spec-compose.md`
- `harness-trace-observation-loop.md`
- `not_measured`
- `tied_verify`
- `tied_checklist_gate_validate`
- `dual contract`
- `Breunig-reported`

**Negative asserts:** guide must not contain scraped article body patterns (e.g. `search_instructions` Fable sections) or `DSPy` as mandatory TIED core.

## build-plan — Slice D contract test

**File:** `tools/bootstrap/lib/prompt-debt-client-eval-playbook-doc.test.mjs`

**Required markers:**

- `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3`
- `## Proof boundary`
- `## Two-plane model`
- `## Model upgrade checklist`
- `## RED before harness edits`
- `## Metric labeling`
- `## Pair-read`
- `## Anti-patterns`
- `tied_validate_consistency`
- `pre-handoff-verification-charter.md`
- `breunig-prompt-debt-compose.md`

## build-plan — Slice H matrix test

**File:** `tools/bootstrap/lib/methodology-composition-matrix-breunig-prompt-debt-row.test.mjs`

- §2 exactly **22** data rows
- Row **22** label includes `Prompt debt`
- Row references `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3`, `breunig-prompt-debt-compose.md`, `prompt-debt-client-eval-playbook.md`
- Header inventory text **22** rows

## build-plan — Slice I

- Narrow `methodology-composition-matrix-farley-executable-spec-row.test.mjs` to row **21** identity only
- Breunig test owns global **22** inventory

## build-plan — Slices B–F

| Slice | Assertion |
| --- | --- |
| B | client-development-index links compose + playbook + comparison + REQ token |
| C | `prompt-debt-operator-checklist.md` nine rows; links compose + playbook |
| E | citdp-policy or template mentions **dual contract** |
| F | Comparison phased table Phases **1–3** **Implemented** with REQ token |

## Close

- `tied_validate_consistency`
- `pseudocode_validate` IMPL gate_mode before pre_implementation gate retry
- Full `node --test tools/bootstrap/lib/*prompt-debt*` + matrix Breunig test