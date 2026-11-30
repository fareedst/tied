# register-inventory.v1 — STDD program register bootstrap

**Date:** 2026-11-29  
**request_token:** PLAN-STDD-PROGRAM-REGISTER-DOGFOOD  
**Method:** Curated scan — `session-handoff.md` with `2026-11` activity; nested paths rolled under parent `REQ-*`.

**Counts:** ~351 `PLAN.md` under `tied-project/working/`; **28** scopes in §4 snapshot (curated).

**October complement (2026-11-29):** [register-inventory-2026-10.v1.md](../../../../non-tied-plans/program-task-register-2026-10-backfill/evidence/register-inventory-2026-10.v1.md) — **14** §4 rows; **58** handoffs scanned.

---

## P-row reconcile (promoted to register §3)

| ID | Band | Task | Scope | Handoff | Status at inventory |
| --- | --- | --- | --- | --- | --- |
| P0-1 | P0 | Bootstrap `PROGRAM-TASK-REGISTER.md` + this inventory | dogfood | store-dogfood-register PLAN | **In progress** (build-plan) |
| P0-2 | P0 | clipboard-client-mode-b-hardening **close_out** blocked — scoped commit or envelope refresh | ADVERSARIAL | [clipboard session-handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/evidence/session-handoff.md) | Open |
| P0-3 | P0 | minitest-statement-tag-binding **close_out** incomplete (parent envelope) | ADVERSARIAL | [minitest session-handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/minitest-statement-tag-binding/evidence/session-handoff.md) | Open |
| P1-1 | P1 | `@build-plan` **mode-b-fidelity-spec-join** (LEAP ring P1) | ADVERSARIAL | [LEAP ring handoff](../../PLAN-CLIPBOARD-MB-LEAP-RING/evidence/session-handoff.md) | Open |
| P1-2 | P1 | `@close-out` **REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION** (MCP restart + probe smoke) | LINKED_MCP | [linked mcp handoff](../../REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/evidence/session-handoff.md) | Open |
| P1-3 | P1 | Parent adversarial **tier2** / next adapter slice when sponsored | ADVERSARIAL | [parent handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/evidence/session-handoff.md) | Sequenced |
| P2-1 | P2 | Operator **hl7receiver** `tied_detail_shape_repair` Phase 2 | DETAIL_SHAPE | [detail-shape handoff](../../REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/evidence/session-handoff.md) | Sponsor/operator |
| P2-2 | P2 | **DOC-TIED-RDB-ANALYSIS** — sponsor review exit questions | DOC | [RDB handoff](../../DOC-TIED-RDB-ANALYSIS/evidence/session-handoff.md) | Sponsor |
| P3-1 | P3 | Optional `@close-out` **REQ-WF_TRIAL_NL_PREDICTABILITY** | WF_TRIAL | [wf nl handoff](../../REQ-WF_TRIAL_NL_PREDICTABILITY/evidence/session-handoff.md) | After P1 tail |

---

## Curated scope table (§4 source)

| Scope | Register phase | Next single action | Handoff | PLAN |
| --- | --- | --- | --- | --- |
| **REQ-TIED_ADVERSARIAL_INQUIRY** (parent) | post-build | See nested sub-scopes; ring + close-out hygiene | [handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_ADVERSARIAL_INQUIRY/PLAN.md) |
| ↳ clipboard-client-mode-b-hardening | post-build-wave-e | Close-out blocked — **P0-2** | [handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/PLAN.md) |
| ↳ minitest-statement-tag-binding | close-out-incomplete | Scoped commit or parent envelope — **P0-3** | [handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/minitest-statement-tag-binding/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_ADVERSARIAL_INQUIRY/minitest-statement-tag-binding/PLAN.md) |
| ↳ mode-b-fidelity-spec-join | pre-implementation | `@build-plan` ring P1 — **P1-1** | [handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join/PLAN.md) |
| ↳ per-run-artifact-isolation | (handoff) | Check handoff Do next when promoting | [handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/per-run-artifact-isolation/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_ADVERSARIAL_INQUIRY/per-run-artifact-isolation/PLAN.md) |
| **PLAN-CLIPBOARD-MB-LEAP-RING** | pre-implementation | Orchestrates P0/P1 ring order | [handoff](../../PLAN-CLIPBOARD-MB-LEAP-RING/evidence/session-handoff.md) | [PLAN](../../PLAN-CLIPBOARD-MB-LEAP-RING/PLAN.md) |
| **FEEDBACK-ACCEPT-CLIPBOARD-MODE-B-2026-11-29** | closed | LEAP proposals approved; ring owns build | [handoff](../../FEEDBACK-ACCEPT-CLIPBOARD-MODE-B-2026-11-29/evidence/session-handoff.md) | [PLAN](../../FEEDBACK-ACCEPT-CLIPBOARD-MODE-B-2026-11-29/PLAN.md) |
| **REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY** | closed (store) | Operator client repair — **P2-1** | [handoff](../../REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/PLAN.md) |
| **REQ-TIED_PROGRAM_TASK_REGISTER** | closed | Methodology shipped; dogfood optional step | [handoff](../../REQ-TIED_PROGRAM_TASK_REGISTER/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_PROGRAM_TASK_REGISTER/PLAN.md) |
| **PLAN-STDD-PROGRAM-REGISTER-DOGFOOD** | pre-implementation | Complete register bootstrap — **P0-1** | [handoff](session-handoff.md) | [PLAN](../PLAN.md) |
| **REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION** | post-build | Client probe smoke + `@close-out` — **P1-2** | [handoff](../../REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/PLAN.md) |
| **REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST** | post-build | Watch `close_out` gate history; ingest path live | [handoff](../../REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST/PLAN.md) |
| **REQ-WF_TRIAL_NL_PREDICTABILITY** | post-build | Optional close-out — **P3-1** | [handoff](../../REQ-WF_TRIAL_NL_PREDICTABILITY/evidence/session-handoff.md) | [PLAN](../../REQ-WF_TRIAL_NL_PREDICTABILITY/PLAN.md) |
| **DOC-TIED-RDB-ANALYSIS** | analysis-complete | Sponsor review — **P2-2** | [handoff](../../DOC-TIED-RDB-ANALYSIS/evidence/session-handoff.md) | [PLAN](../../DOC-TIED-RDB-ANALYSIS/PLAN.md) |
| **REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT** | post-build | `@close-out` when sponsored | [handoff](../../REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT/PLAN.md) |
| **PLAN-TIED-LG-P5-CHECKLIST** | close-out-ready | Close-out when sponsor ready | [handoff](../../PLAN-TIED-LG-P5-CHECKLIST/evidence/session-handoff.md) | [PLAN](../../PLAN-TIED-LG-P5-CHECKLIST/PLAN.md) |
| **PLAN-TIED-LG-P6-MULTI-TASK** | (Nov handoff) | See folder handoff | [handoff](../../PLAN-TIED-LG-P6-MULTI-TASK/evidence/session-handoff.md) | [PLAN](../../PLAN-TIED-LG-P6-MULTI-TASK/PLAN.md) |
| **PLAN-TIED-LG-P7-CONVERGENCE** | (Nov handoff) | See folder handoff | [handoff](../../PLAN-TIED-LG-P7-CONVERGENCE/evidence/session-handoff.md) | [PLAN](../../PLAN-TIED-LG-P7-CONVERGENCE/PLAN.md) |
| **REQ-AGENT_WEB_SEMANTIC_COORDINATION** | pre-implementation (typical) | See handoff | [handoff](../../REQ-AGENT_WEB_SEMANTIC_COORDINATION/evidence/session-handoff.md) | [PLAN](../../REQ-AGENT_WEB_SEMANTIC_COORDINATION/PLAN.md) |
| **REQ-PSEUDOCODE_AGENT_VOCABULARY** | (Nov handoff) | See handoff | [handoff](../../REQ-PSEUDOCODE_AGENT_VOCABULARY/evidence/session-handoff.md) | [PLAN](../../REQ-PSEUDOCODE_AGENT_VOCABULARY/PLAN.md) |
| **REQ-TIED_SKILL_QUALITY_CONTRACT** | (Nov handoff) | See handoff | [handoff](../../REQ-TIED_SKILL_QUALITY_CONTRACT/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_SKILL_QUALITY_CONTRACT/PLAN.md) |
| **REQ-MCP_PROTOCOL_2026_07_28** | (Nov handoff) | See handoff | [handoff](../../REQ-MCP_PROTOCOL_2026_07_28/evidence/session-handoff.md) | [PLAN](../../REQ-MCP_PROTOCOL_2026_07_28/PLAN.md) |
| **REQ-TIED_HARNESS_PLATFORM_TAXONOMY** | (Nov handoff) | See handoff | [handoff](../../REQ-TIED_HARNESS_PLATFORM_TAXONOMY/evidence/session-handoff.md) | [PLAN](../../REQ-TIED_HARNESS_PLATFORM_TAXONOMY/PLAN.md) |
| **PLAN-WF-TRIAL-COMPARISON-MATRIX** | (Nov handoff) | Matrix maintenance | [handoff](../../PLAN-WF-TRIAL-COMPARISON-MATRIX/evidence/session-handoff.md) | [PLAN](../../PLAN-WF-TRIAL-COMPARISON-MATRIX/PLAN.md) |
| **PLAN-WF-TRIAL-RUNS-REGISTRY** | (Nov handoff) | Registry hygiene | [handoff](../../PLAN-WF-TRIAL-RUNS-REGISTRY/evidence/session-handoff.md) | [PLAN](../../PLAN-WF-TRIAL-RUNS-REGISTRY/PLAN.md) |

---

## Reconcile gaps (advisory)

Hundreds of top-level `working/*` folders and nested adversarial slices exist without Nov 2026 handoff updates; omitted from §4 per curated policy. Re-run `sub-program-register-reconcile` at close-out to add missing rows.

**Excluded by policy:** `FACILITATOR-WF-*` unless sponsor re-prioritizes WF trial operations in register.