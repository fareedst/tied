# Session handoff — REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3

**handoff_kind:** phase_snapshot  
**date:** 2026-11-22  
**request_token:** REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3  
**prompt_type:** handoff  
**plan_phase:** post-build  
**depth_tier:** minimal · **gate_policy:** advisory

## Plan spine

| Field | Value |
| --- | --- |
| **Canonical plan** | [../PLAN.md](../PLAN.md) |
| **program_phase** | build-plan-complete → close-out |
| **Slices** | A–I (compose, index, checklist, playbook, citdp, comparison, tokens, MCM 22, test reconcile) |

## Authoritative refs

| Ref | Path |
| --- | --- |
| Tracker | [../checklist-tracker.yaml](../checklist-tracker.yaml) |
| CITDP (working) | [../CITDP-REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml](../CITDP-REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml) |
| Test strategy | [../test-strategy.md](../test-strategy.md) |
| IMPL (working) | [../IMPL-TIED_BREUNIG_PROMPT_DEBT_WAVE3-pseudocode.md](../IMPL-TIED_BREUNIG_PROMPT_DEBT_WAVE3-pseudocode.md) |
| Operator checklist (draft) | [../prompt-debt-operator-checklist.md](../prompt-debt-operator-checklist.md) |
| Refine gate note | [refine-plan-handoff.md](refine-plan-handoff.md) |

## Plan execution steps

**Last updated:** 2026-11-22 · **prompt_type:** handoff · **PLAN:** ../PLAN.md

### Required

- [x] refine-plan-slices — PLAN A–I + Appendix row 22
- [x] citdp-working-draft — CITDP + test-strategy + tracker
- [x] impl-pseudocode-validate — working sidecar `pseudocode_validate` ok
- [x] mint-req-arch-impl — TIED MCP after `tied_config_get_base_path`
- [x] slice-a-compose-guide — `tied-bundle/docs/breunig-prompt-debt-compose.md` + RED contract test
- [x] slice-b-cdi-quick-reads — client-development-index row
- [x] slice-c-checklist-finalize — operator checklist paths in compose test
- [x] slice-d-client-eval-playbook — `prompt-debt-client-eval-playbook.md` + contract test
- [x] slice-e-citdp-dual-contract — citdp-policy dual-contract pointer
- [x] slice-f-comparison-reciprocals — Phases 1–3 Implemented + REQ backlinks
- [x] slice-h-matrix-row-22 — MCM LEAP 21→22 + Appendix A row committed
- [x] slice-i-farley-test-narrow — Farley matrix test: row 21 identity only
- [x] citdp-persist — `tied-project/citdp/CITDP-REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml`
- [x] verification-gate — `tied_checklist_gate_validate` verification allowed
- [x] tied-validate-consistency — close build-plan

### Optional

- [ ] vocab-record-prompt-debt — quality-assurance.md (Defer v1)

### Recommendations

- **Costly:** MCM §2 **21→22** must ship in same commit as Breunig matrix test + parent REQ LEAP (co-requirement SC-MCM-DOC).
- **Costly:** Narrow Farley global row-count test in **Slice I**—do not leave two tests asserting §2 inventory.
- **Rejected:** DSPy/GEPA MCP; vendor prompt paste in docs.

### Changelog (this REQ)

- 2026-11-22 refine-plan: PLAN A–I, CITDP, IMPL, test-strategy, tracker, checklist draft
- 2026-11-22 handoff: disk handoff for `@build-plan` with slice checklist
- 2026-11-22 build-plan: slices A–I; 10 contract tests green; MCM row 22; [build-plan-handoff.md](build-plan-handoff.md)

## Environment

| Field | Value |
| --- | --- |
| **workspace_root** | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| **TIED_BASE_PATH** | `/Users/fareed/Documents/dev/chatgpt/stdd/tied-project` (`tied_config_get_base_path` ok) |
| **execution_site** | client repo (stdd) |
| **git** | no automatic commit from handoff |

## Requirements and dependencies

**Primary:** `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3` (to be minted)

**depends_on:** `REQ-TIED_EXTERNAL_SERVICE_COMPARISON`, `REQ-TIED_METHODOLOGY_COMPOSITION_MATRIX`, `REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3`, `REQ-TIED_HARNESS_PLATFORM_SEAM`

**Source comparison:** `docs/comparisons/dbreunig-prompt-debt-vs-tied-agent-management.md`

## Finished this session

- refine-plan artifacts complete; `pre_implementation` gate blocked pending REQ mint (expected).

## Do next

`@close-out` for traceable commit (see [build-plan-handoff.md](build-plan-handoff.md)).

## Constraints

- Doc-compose only; no DSPy MCP; no Breunig article body in-repo.
- Comparison markdown must not mint REQ tokens in prose (use YAML + backlinks).
- IMPL sidecar promote to `tied-project/implementation-decisions/` on register.

## Repeatable verification

```bash
# After implement
node --test tools/bootstrap/lib/breunig-prompt-debt-compose-doc.test.mjs
node --test tools/bootstrap/lib/prompt-debt-client-eval-playbook-doc.test.mjs
node --test tools/bootstrap/lib/methodology-composition-matrix-breunig-prompt-debt-row.test.mjs
# MCP: tied_validate_consistency
```