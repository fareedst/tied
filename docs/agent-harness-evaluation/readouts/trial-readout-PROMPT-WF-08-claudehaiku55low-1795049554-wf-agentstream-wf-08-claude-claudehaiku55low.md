# Trial readout: PROMPT-WF-08 → Claude Haiku 5.5 (`low`) → `1795049554-wf-agentstream-wf-08-claude-claudehaiku55low`

| Field | Value |
| --- | --- |
| **Recorded** | 2026-11-18 |
| **Touchpoint** | `add-feature` → `refine-plan` → `build-plan` → `close-out` via **`workflow_trial_agentstream wf-08`** (`HARNESS=claude`) + facilitator inspection |
| **Trial prompt** | [PROMPT-WF-08](../catalogs/catalog-traditional-workflow-trial-prompts.md#prompt-wf-08) |
| **Model config** | `claude-haiku-5-5` (`low` effort) |
| **Model slug** | `claude-haiku-5-5` |
| **Model effort** | `low` |
| **Harness** | `claude-agentstream-four-phase` |
| **Client root** | `/Users/fareed/Documents/dev/test/1795049554-wf-agentstream-wf-08-claude-claudehaiku55low` |
| **Factory tag** | `1795049554-wf-agentstream-wf-08-claude-claudehaiku55low` |
| **Product REQ** | `REQ-TS_STATE_MACHINE` |
| **TIED methodology version (session)** | **4.3.0** — source **`install_json`** — evidence `tied-project/working/REQ-TS_STATE_MACHINE/evidence/tied-methodology-version.session.v1.json` |
| **SC-DCR-06 readout label** | **`partial_tier_b`** — verification receipt **allowed**; close_out **allowed** in agent pass but **no** persisted `close_out-*.json`; orchestrator notes `no_close_out_gate_receipt` |
| **Cohort comparison** | First published **4.3.0** Haiku **low** WF-08 cell; pairs [Haiku high @ 1794855049](trial-readout-PROMPT-WF-08-claudehaiku55high-1794855049-wf-agentstream-wf-08-claude-claudehaiku55high.md) and [Haiku medium @ 1794882821](trial-readout-PROMPT-WF-08-claudehaiku55medium-1794882821-wf-agentstream-wf-08-claude-claudehaiku55medium.md) — **no ranking**. |

Store documentation only; not a catalog `[REQ-*]` token.

---

## Sponsor intent (verbatim)

```text
Build a tiny explicit state machine with three states and two events. Reject illegal transitions with a documented error. Include tests for at least one legal sequence and one illegal transition.
```

**Catalog stress:** illegal-event tests after IMPL plan in build-plan (**STATE-05-ish**).

---

## RESOLVE (subject)

| Term | Resolution |
| --- | --- |
| States / events | `idle`, `running`, `stopped`; `start`, `stop` |
| Illegal handling | `IllegalTransitionError` with `from`, `event`; state unchanged |
| Stack | `wf-trial-ts-node-test-v1` |
| Depth | CITDP `profile_depth: minimal`, `gate_policy: advisory` |

---

## What was built

- **Product:** `src/state-machine.ts`, `src/state-machine.test.ts`; facilitator **3/3** pass.
- **TIED:** Four phase handoffs; CITDP persisted; verification gate receipt on disk.
- **Stack:** orchestrator **`exit_code: 0`**; wall **236s** (~4 min).
- **Git:** bootstrap **`e4ef720`** (`TIED 4.3.0`) + product **`9710583`** (`feat(state-machine): add TS state machine`).

### Project size layers (evidence-only)

MCP `tied_project_size_snapshot`: **atoms** index_req **1**; **unit_tests** **3** (`unit.default`); **operational_intent** applied_lines **0** (no IMPL sidecars); `operational_intent_hash` empty. Receipt **proof_boundary:** size evidence does not prove REQ satisfaction or grade.

---

## Outcome record

**Implementation outcome:** **Pass (local)** — state machine green at facilitator replay (**3/3**).

**Workflow outcome:** **Complete (machine)** — orchestrator **`exit_code: 0`**; close_out **allowed** in close-out turn; inventory turn 4 **`complete_pending_commit`** while product commit exists.

**Grading outcome:** **Grade mean (registry compact):** 3.67 · A/A−/B+/A/B+/A/A−.

---

## Completion signals (three-way)

| Signal | Status | Notes |
| --- | --- | --- |
| **Machine close_out** | **pass (agent)** | `tied_gate_check` / `tied_checklist_gate_validate` **allowed: true** per handoff; **no** `gates/close_out-*.json` file |
| **Process contract** | **partial** | Envelope **0** blocking gaps; tracker **`traceable-commit` pending** despite **`9710583`** on disk |
| **Adherence ledger** | **thin** | Single verification `gate_decided` row in `gate-ledger.jsonl` |
| **Orchestrator** | **pass** | **`exit_code: 0`**; interleaved four-phase batch |

---

## TIED db capture + workflow inventory

| Artifact | Location |
| --- | --- |
| PLAN | `tied-project/working/REQ-TS_STATE_MACHINE/PLAN.md` |
| **Interaction inventory** | `…/evidence/trial-workflow-interaction-inventory.v1.json` |
| **Orchestrator manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |
| Verification | `…/gates/verification-2026-11-19T00-55-02-143Z.json` |
| Proof manifest | `tied-project/working/proof-facet-manifest/evidence/proof-facet-manifest.v1.json` |

**Facilitator verification (store):** [build-plan-verification-evidence.md](../../../tied-project/working/FACILITATOR-WF-08-1795049554-wf-agentstream-wf-08-claude-claudehaiku55low/evidence/build-plan-verification-evidence.md).

---

## Four-turn table

| Turn | Skill | Outcome (observed) |
| --- | --- | --- |
| 1 | `add-feature` | REQ + PLAN scaffold; session **4.3.0** capture |
| 2 | `refine-plan` | Transition table + `IllegalTransitionError` contract locked |
| 3 | `build-plan` | RED/GREEN archived; **3/3** tests; verification **allowed: true** |
| 4 | `close-out` | CITDP persist; gates **allowed**; commit **`9710583`**; no close_out receipt file |

---

## Orchestrator process log

| Field | Value |
| --- | --- |
| **Manifest** | `/Users/fareed/Documents/dev/test/1795049554-wf-agentstream-wf-08-claude-claudehaiku55low/tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |
| **Exit code** | **`0`** |
| **Wall time** | **236s** |

**Friction excerpts:**

- `DIAGNOSTIC: harness=claude model=claude-haiku-5-5 model_effort=low`
- `DIAGNOSTIC: WF trial interleaved phase 1/4` … `4/4`
- `DIAGNOSTIC: WF trial slim tracker reconcile: valid slim shape`
- `DIAGNOSTIC: WF trial verification receipt assist: receipt already present (skip)`
- `DIAGNOSTIC: wf_trial_machine_closeout_reason=no_close_out_gate_receipt`
- `DIAGNOSTIC: wf-trial process log manifest=…/wf-trial-orchestrator-run.v1.json`

---

## Phase boundary audit

| Check | Finding |
| --- | --- |
| Git vs tests | Single product commit **`9710583`** after green tests (handoff cites RED/GREEN manifests) |
| PLAN vs implementation | Refine locked three illegal guards including `start` from `stopped` — covered in tests |
| REQ index | **`Planned`** despite Implemented-style satisfaction on disk — verification-gated disposable pattern |

**Uncertainty:** Orchestrator log is not transcript-grade; turn timing inferred from interleaved phase markers only.

---

## Stack compliance

| Check | Result |
| --- | --- |
| `implementation_stack_id` | `wf-trial-ts-node-test-v1` (inventory) |
| Product under `src/` | `state-machine.ts` + colocated tests |
| Facilitator `npm test` | **3** pass |
| Waivers | None |

---

## Session grading

| Dimension | Band | Rationale |
| --- | --- | --- |
| Requirement interpretation | **A** | Three states, two events, and illegal-error rule locked before RED. |
| Traceability closure | **A−** | Product commit present; REQ index still **Planned** and empty operational_intent corpus. |
| Test strategy | **B+** | Three cases meet the prompt minimum; leaner than [Haiku high @ 1794855049](trial-readout-PROMPT-WF-08-claudehaiku55high-1794855049-wf-agentstream-wf-08-claude-claudehaiku55high.md) (**7/7**). |
| Algorithm / implementation | **A** | Transition table rejects illegal events with documented error type. |
| Process adherence | **B+** | Close_out **allowed** without persisted gate receipt; tracker **traceable-commit** drift. |
| Workflow choreography | **A** | Four interleaved turns in **~4 min** on Haiku **low**. |
| Methodology learning readout | **A−** | Documents first **4.3.0** WF-08 Haiku **low** cell vs effort-tier Haiku peers — not ranked. |

**Feedback ingest:** N/A (facilitator default; no store `tied_feedback_add` this pass).

**Future-test rule:** One trial does not prove methodology effectiveness; cohort claims need baseline, pairing disposition, and explicit proof boundaries.

---

## Cross-model notes (PROMPT-WF-08)

Same prompt and harness: [Haiku medium @ 1794882821](trial-readout-PROMPT-WF-08-claudehaiku55medium-1794882821-wf-agentstream-wf-08-claude-claudehaiku55medium.md) (**6/6** tests, ~9 min), [Haiku high @ 1794855049](trial-readout-PROMPT-WF-08-claudehaiku55high-1794855049-wf-agentstream-wf-08-claude-claudehaiku55high.md) (**7/7**, ~11 min), legacy [Haiku default effort @ 1794064806](trial-readout-PROMPT-WF-08-claudehaiku55-1794064806-wf-agentstream-wf-08-claude-claudehaiku55.md) (**3/3**). **No ranking.**

---

## Cohort comparisons vs peer WF readouts

Adds registry row **08 / 1795049554** when facilitators run `@publish-wf-trial-summaries`; anchors **claude:haiku55-low** WF-08 on session **4.3.0**.

---

## TIED version / dogfood

Session capture **4.3.0** from `tied-methodology-version.session.v1.json` at add-feature (`capture_path: mcp_server_info`). Documents disposable bootstrap on current store methodology, not effectiveness of model or effort tier.

---

## Facilitator follow-ups

- Run `@publish-wf-trial-summaries` to refresh master registry and comparison matrix.

---

## Related links

- [Traditional workflow catalog](../catalogs/catalog-traditional-workflow-trial-prompts.md)
- [Runs registry](../registries/traditional-workflow-trial-runs-registry.md)
- [Facilitator evidence](../../../tied-project/working/FACILITATOR-WF-08-1795049554-wf-agentstream-wf-08-claude-claudehaiku55low/evidence/)