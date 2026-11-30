# Program task register (primary rollup)

**Purpose:** Single committed source for **pending** and **planned** work across the TIED methodology store (`stdd`). Update when tasks start or finish (same session as handoff or traceable commit).

**Does not replace:** Per-request execution in `tied-project/working/{REQ-TOKEN}/PLAN.md`, `checklist-tracker.yaml`, and `evidence/session-handoff.md`. Those stay authoritative for scope, gates, and changelog. This register **summarizes** priority order and sponsor-blocked items.

**Methodology:** [program-task-register.md](../tied-bundle/docs/program-task-register.md) · template [program-task-register.v1.template.md](../tied-bundle/templates/program-task-register.v1.template.md) · [REQ-TIED_PROGRAM_TASK_REGISTER](REQ-TIED_PROGRAM_TASK_REGISTER/PLAN.md).

**Program context:** TIED store — methodology, MCP, agentstream, WF trials, adversarial inquiry dogfood. Core index: [client-development-index.md](../tied-bundle/docs/client-development-index.md).

**Last reviewed:** 2026-11-29  
**Curation:** November 2026 **primary** pending snapshot + October 2026 **complement** (see §4).  
**Git baseline:** `1189ebd6` (`main`) — Nov dogfood `c72d6523` + Oct complement `1189ebd6` ([non-tied close](../non-tied-plans/program-task-register-2026-10-backfill/evidence/traceable-commit-evidence.md))

---

## Umbrella scope (largest active threads)

| Token / label | Role | Plan phase (handoff &gt; PLAN header) |
| --- | --- | --- |
| [REQ-TIED_ADVERSARIAL_INQUIRY](REQ-TIED_ADVERSARIAL_INQUIRY/) | Mode B adapters, clipboard hardening, LEAP ring slices | **post-build** parent; several sub-scopes **close_out incomplete** |
| [PLAN-CLIPBOARD-MB-LEAP-RING](PLAN-CLIPBOARD-MB-LEAP-RING/) | Ordered follow-on from clipboard Mode B accept batch | **pre-implementation** (P0 minitest shipped; P1 spec-join next) |

**Depends on (subordinate adversarial slices):**

- [clipboard-client-mode-b-hardening](REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/) — build done; **close_out blocked**
- [minitest-statement-tag-binding](REQ-TIED_ADVERSARIAL_INQUIRY/minitest-statement-tag-binding/) — build done; **close_out incomplete**
- [mode-b-fidelity-spec-join](REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join/) — ring **P1**; `@build-plan` next
- [per-run-artifact-isolation](REQ-TIED_ADVERSARIAL_INQUIRY/per-run-artifact-isolation/) — see sub handoff

**Recent delivery (store):** detail-file shape repair (`REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY`), program-task-register methodology, client feedback store ingest.

---

## Dependency overview

```mermaid
flowchart LR
  FB[FEEDBACK-ACCEPT-CLIPBOARD-MB]
  RING[PLAN-CLIPBOARD-MB-LEAP-RING]
  ADV[REQ-TIED_ADVERSARIAL_INQUIRY]
  MT[minitest-statement-tag-binding]
  SJ[mode-b-fidelity-spec-join]
  CH[clipboard-client-mode-b-hardening]
  LM[REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION]
  FB --> RING
  RING --> MT
  RING --> SJ
  ADV --> CH
  ADV --> MT
  ADV --> SJ
  SJ --> LM
```

---

## Priority-ordered pending tasks

Work top to bottom unless the sponsor reorders. **Sponsor** = human decision or operator-run client action.

### P0 — Close-out and traceability

| ID | Owner | Task | Scope | Evidence / notes |
| --- | --- | --- | --- | --- |
| P0-1 | Agent | ~~Bootstrap **PROGRAM-TASK-REGISTER.md** + inventory~~ **Done 2026-11-29** (build-plan dogfood) | PTR | [register-inventory.v1.md](REQ-TIED_PROGRAM_TASK_REGISTER/store-dogfood-register/evidence/register-inventory.v1.md) |
| P0-2 | Agent | **clipboard-client-mode-b-hardening** — scoped traceable commit or refresh parent envelope, re-`@close-out` | ADVERSARIAL | [session-handoff](REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/evidence/session-handoff.md) (`close_out` blocked) |
| P0-3 | Agent | **minitest-statement-tag-binding** — scoped commit or parent envelope reconcile, re-`@close-out` | ADVERSARIAL | [session-handoff](REQ-TIED_ADVERSARIAL_INQUIRY/minitest-statement-tag-binding/evidence/session-handoff.md) |

### P1 — Authorized build / close-out tail

| ID | Owner | Task | Scope | Evidence / notes |
| --- | --- | --- | --- | --- |
| P1-1 | Agent | **`@build-plan`** [mode-b-fidelity-spec-join](REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join/) (LEAP ring P1) | ADVERSARIAL | [LEAP ring handoff](PLAN-CLIPBOARD-MB-LEAP-RING/evidence/session-handoff.md) |
| P1-2 | Agent / Sponsor | **`@close-out`** [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION](REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/) after client MCP restart + probe | LINKED_MCP | [session-handoff](REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/evidence/session-handoff.md) |
| P1-3 | Agent | Parent adversarial **tier3** or next language adapter when sponsored | ADVERSARIAL | [parent Do next](REQ-TIED_ADVERSARIAL_INQUIRY/evidence/session-handoff.md) |

### P2 — Sponsor-blocked

| ID | Owner | Task | Scope | Evidence / notes |
| --- | --- | --- | --- | --- |
| P2-1 | Sponsor / Operator | **hl7receiver** client `tied_detail_shape_repair` Phase 2 (dry-run / apply) | DETAIL_SHAPE | [session-handoff](REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/evidence/session-handoff.md) |
| P2-2 | Sponsor | Review [DOC-TIED-RDB-ANALYSIS](DOC-TIED-RDB-ANALYSIS/) exit questions | DOC | [session-handoff](DOC-TIED-RDB-ANALYSIS/evidence/session-handoff.md) |

### P3 — Sequenced after P2 / optional

| ID | Owner | Task | Scope | Notes |
| --- | --- | --- | --- | --- |
| P3-1 | Agent | Optional `@close-out` [REQ-WF_TRIAL_NL_PREDICTABILITY](REQ-WF_TRIAL_NL_PREDICTABILITY/) | WF_TRIAL | [session-handoff](REQ-WF_TRIAL_NL_PREDICTABILITY/evidence/session-handoff.md) |
| P3-2 | Agent | `PLAN-TIED-LG-P5/P6/P7` close-out when sponsor pulls learning-goals wave | LG | See respective handoffs |

---

## Per-scope status snapshot

Curated activity (~351 `PLAN.md` exist; not all listed). Nested adversarial slices roll up under parent where noted.

### November 2026 (primary)

| Scope | Plan phase | Build | Close-out / status | Next single action |
| --- | --- | --- | --- | --- |
| REQ-TIED_ADVERSARIAL_INQUIRY | post-build | Adapters + dogfood study | Sub-scopes mixed | **P0-2**, **P0-3**, **P1-1** |
| PLAN-CLIPBOARD-MB-LEAP-RING | pre-implementation | P0 minitest shipped | Ring orchestration | **P1-1** |
| REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY | closed (store) | MCP repair shipped | Close-out ok (`ce935b65`) | **P2-1** operator |
| REQ-TIED_PROGRAM_TASK_REGISTER | closed | Methodology template | Close-out ok | Dogfood done **P0-1** |
| REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION | post-build | Probe + tests | Pending | **P1-2** |
| REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST | post-build | Ingest MCP | See handoff gates | Monitor |
| REQ-WF_TRIAL_NL_PREDICTABILITY | post-build | Analysis shipped | Optional | **P3-1** |
| DOC-TIED-RDB-ANALYSIS | analysis-complete | Reports | Non-TIED doc | **P2-2** |
| REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT | post-build | Product | Sponsor close-out | When ready |
| PLAN-TIED-LG-P5-CHECKLIST | close-out-ready | Checklist wave | — | **P3-2** |
| PLAN-WF-TRIAL-COMPARISON-MATRIX | maintenance | Matrix | — | See handoff |
| PLAN-WF-TRIAL-RUNS-REGISTRY | maintenance | Registry | — | See handoff |
| REQ-AGENT_WEB_SEMANTIC_COORDINATION | pre-implementation | — | — | See handoff |
| REQ-PSEUDOCODE_AGENT_VOCABULARY | (Nov) | — | — | See handoff |
| REQ-TIED_SKILL_QUALITY_CONTRACT | (Nov) | — | — | See handoff |
| REQ-MCP_PROTOCOL_2026_07_28 | (Nov) | — | — | See handoff |
| REQ-TIED_HARNESS_PLATFORM_TAXONOMY | (Nov) | — | — | See handoff |

### October 2026 (complement)

| Scope | Plan phase | Build | Close-out / status | Next single action |
| --- | --- | --- | --- | --- |
| PLAN-TIED-LG-P1…P4 (rollup) | P1 built → P4 closed | LangGraph pilot + acceptance | P4 commit 2026-10-31 | Nov **P3-2** for P5–P7 |
| REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP | closed | HTOL guide + skill | 2026-10-21 close-out | Optional Kaizen capture |
| REQ-TIED_CLIENT_FEEDBACK_CAPTURE | pre-implementation | — | Refine only | `@build-plan` when sponsored |
| PLAN-HANDOFF-CLEAR-WORKSPACE-SKILLS | closed | handoff + clear-workspace skills | 2026-10-18 close_out pass | Sponsor commit if unpushed |
| REQ-PROMPT_TYPE_PLAN_CLOSE_OUT_COMMIT | closed | close_out contract | `cf2c43b4` | — |
| REQ-TIED_TOOL_INPUT_COMPATIBILITY | closed | MCP input QC | 2026-10-20 + Kaizen | — |
| PLAN-LANGCHAIN-HARNESS-COMPARISON | closed | doc comparison | verification 2026-10-21 | — |
| REQ-TIED_BROWNFIELD_INTENT_ELEVATION | closed | intent matrix MCP | `a2be105e` | Phase 2 → source graph REQ |
| REQ-TIED_INCIDENT_REVERT_EVAL_CORPUS | closed | corpus doc | 2026-10-17 | — |
| DOC-STDD-TIED-PROJECT-BROWNFIELD | sprint closed | gap sprint + EDPC | 2026-10-31 `c74a4d96` | — |
| REQ-TIED_PROCESS_CERTIFICATION_READINESS | closed | PCR MCP layer | `75f41a15` | External appraisal optional |
| REQ-TIED_CONTEXT_ADAPTIVE_ENGINEERING | closed | CASE slices 0–5 | `11f68054` | Opt-in MCP |
| PLAN-TIED-QMM-METHODOLOGY-LEARNING | closed | W0–W5 | W6 waived 2026-10-10 | Kaizen Phase 3 deferred |
| REQ-TIED_EDPC_COMPREHENSION | slice D closed | Workflow D | 2026-10-19 gates | Further slices when sponsored |

Evidence: [register-inventory-2026-10.v1.md](../non-tied-plans/program-task-register-2026-10-backfill/evidence/register-inventory-2026-10.v1.md).

---

## Planned (not yet authorized)

| Label | Deliverable | Exit criterion | Blocker |
| --- | --- | --- | --- |
| Register lint extension | `tied_project_lint` freshness vs open `working/REQ-*` | Report + advisory only | Deferred `REQ-TIED_PROJECT_LINT` wave |
| Full working inventory | Auto snapshot all 351 PLAN paths | Not required for v1 | Sponsor policy: curated register |

---

## Process hygiene (cross-REQ)

| Item | Status | Action |
| --- | --- | --- |
| Adversarial parent **envelope** vs sub-scope close-outs | Drift (11 gaps cited on sub close-outs) | Reconcile before **P0-2** / **P0-3** |
| Register vs open folders | Nov bootstrap + Oct backfill | Advisory `sub-program-register-reconcile` at next store close-out |
| Oct 2026 scan | **58** handoffs matched `2026-10`; **14** in §4 complement | **44** omitted (dedup / low priority); see Oct inventory |
| ~323 working folders without Nov snapshot row | Expected | Add rows when handoff updates or sponsor promotes priority |

---

## Maintenance rules

1. **Starting work:** Note task ID (P0–P3) in owning `session-handoff.md` changelog.
2. **Finishing work:** Strike through P-row or move to **Completed** with date.
3. **New REQ:** Add §4 row + P-band row via `@add-feature`; do not grow register into a second PLAN.
4. **Sponsor decisions:** Keep in **P2** until recorded in PLAN/CITDP.

### Completed (archive)

| Date | ID | Summary |
| --- | --- | --- |
| 2026-11-29 | P0-1 | Program register bootstrap (`PLAN-STDD-PROGRAM-REGISTER-DOGFOOD`) |
| 2026-11-29 | — | `REQ-TIED_PROGRAM_TASK_REGISTER` methodology close-out |
| 2026-11-29 | — | `REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY` store close-out (`ce935b65`) |
| 2026-11-29 | — | Clipboard Mode B accept batch + LEAP ring PLAN |
| 2026-10-31 | — | DOC-STDD brownfield gap sprint + LG P4 acceptance push (`c74a4d96` / `58c1fa9b`) |
| 2026-10-21 | — | HTOL (`REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP`) + LangChain harness comparison doc |
| 2026-10-20 | — | Plan-close-out REQ (`cf2c43b4`) + tool input compatibility + Kaizen |
| 2026-10-18 | — | handoff/clear-workspace skills, CASE (`11f68054`), PCR (`75f41a15`) |
| 2026-10-17 | — | Incident revert eval corpus close-out |
| 2026-10-13 | — | Brownfield intent elevation (`a2be105e`) |
| 2026-10-10 | — | QMM methodology learning program closed (W6 waived) |

---

## Quick links

| Artifact | Path |
| --- | --- |
| This register | `tied-project/working/PROGRAM-TASK-REGISTER.md` |
| Operator guide | `tied-bundle/docs/program-task-register.md` |
| Inventory (Nov dogfood) | `REQ-TIED_PROGRAM_TASK_REGISTER/store-dogfood-register/evidence/register-inventory.v1.md` |
| Inventory (Oct complement) | `non-tied-plans/program-task-register-2026-10-backfill/evidence/register-inventory-2026-10.v1.md` |
| Adversarial parent | `REQ-TIED_ADVERSARIAL_INQUIRY/PLAN.md`, `evidence/session-handoff.md` |
| LEAP ring | `PLAN-CLIPBOARD-MB-LEAP-RING/PLAN.md` |
| Client development index | `tied-bundle/docs/client-development-index.md` |