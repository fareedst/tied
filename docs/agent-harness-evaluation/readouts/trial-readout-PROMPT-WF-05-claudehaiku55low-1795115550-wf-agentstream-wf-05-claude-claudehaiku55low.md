# Trial readout: PROMPT-WF-05 → Claude Haiku 5.5 (low effort) → `1795115550-wf-agentstream-wf-05-claude-claudehaiku55low`

| Field | Value |
| --- | --- |
| **Recorded** | 2026-11-27 |
| **Touchpoint** | `add-feature` → `refine-plan` → `build-plan` → `close-out` via **`workflow_trial_agentstream wf-05`** (`HARNESS=claude`; **interleaved** four-phase) + facilitator inspection |
| **Trial prompt** | [PROMPT-WF-05](../catalogs/catalog-traditional-workflow-trial-prompts.md#prompt-wf-05) |
| **Model config** | `claude-haiku-5-5` (`low` effort) |
| **Model slug** | `claude-haiku-5-5` |
| **Harness** | `claude-agentstream-four-phase` |
| **Client root** | `/Users/fareed/Documents/dev/test/1795115550-wf-agentstream-wf-05-claude-claudehaiku55low` |
| **Factory tag** | `1795115550-wf-agentstream-wf-05-claude-claudehaiku55low` |
| **Product REQ** | `REQ-CSV_ROW_MAPPER` |
| **TIED methodology version (session)** | **4.3.0** — source **`install_json`** — `tied-project/working/REQ-CSV_ROW_TO_OBJECT_MAPPER/evidence/tied-methodology-version.session.v1.json` |
| **SC-DCR-06 readout label** | **`machine_complete (Full)`** — orchestrator **`exit_code: 0`**; facilitator **`10/10`** tests |

Store documentation only; not a catalog `[REQ-*]` token.

---

## Sponsor intent (verbatim)

```text
Build a library that maps CSV rows to objects using a header row and string columns. The sponsor note mentions empty files once: behavior for zero data rows must be explicit in your written acceptance criteria before implementation. Include tests for header-only and one-data-row files.
```

---

## RESOLVE (subject)

| Term | Resolution |
| --- | --- |
| Product token | `REQ-CSV_ROW_TO_OBJECT_MAPPER` (facilitator canonical `REQ-CSV_ROW_MAPPER`) |
| Stack | `wf-trial-ts-node-test-v1` |
| Depth | CITDP `profile_depth: minimal`, `gate_policy: advisory` |

---

## What was built

- **surface:** TypeScript library under `src/` with node:test coverage (`npm test`).
- **test_command:** facilitator **`10/10`** green at replay (2026-11-27).
- **product_req_confirm:** `REQ-CSV_ROW_MAPPER`
- **Stack:** `wf-trial-ts-node-test-v1`; orchestrator **`exit_code: 0`**.
- **Git:** product HEAD **`298cec1`**.

---

## Outcome record

**Implementation outcome:** **Pass (local)** — green at facilitator replay.

**Workflow outcome:** **Complete (machine)** — verification receipt present; orchestrator **`exit_code: 0`**.

**Grading outcome:** **Grade mean (registry compact):** 3.81 · A/A/A-/A/B+/A/A-.

---

## Completion signals (three-way)

| Signal | Status | Notes |
| --- | --- | --- |
| **Machine close_out** | **pass** | **pass** — `close_out-*.json` with `allowed: true` |
| **Process contract** | **partial** | Phase handoffs and inventory on disk; advisory gate policy |
| **Adherence ledger** | **partial** | Not re-run in this facilitator pass |
| **Orchestrator** | **pass** | **`exit_code: 0`** |

---

## TIED db capture + workflow inventory

| Artifact | Location |
| --- | --- |
| PLAN | `tied-project/working/REQ-CSV_ROW_TO_OBJECT_MAPPER/PLAN.md` |
| **Interaction inventory** | `tied-project/working/REQ-CSV_ROW_TO_OBJECT_MAPPER/evidence/trial-workflow-interaction-inventory.v1.json` |
| **Orchestrator manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |

**Facilitator verification (store):** [build-plan-verification-evidence.md](../../../tied-project/working/FACILITATOR-WF-05-1795115550-wf-agentstream-wf-05-claude-claudehaiku55low/evidence/build-plan-verification-evidence.md).

---

## Four-turn table

| Turn | Skill | Outcome (observed) |
| --- | --- | --- |
| 1 | `add-feature` | REQ + PLAN; session methodology **4.3.0** |
| 2 | `refine-plan` | Stack locked `wf-trial-ts-node-test-v1` |
| 3 | `build-plan` | **10/10** GREEN; verification **`allowed: true`** |
| 4 | `close-out` | Machine close_out receipt on disk |

---

## Orchestrator process log

| Field | Value |
| --- | --- |
| **Manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |
| **Exit code** | **`0`** |

**Friction excerpts (stderr):**

- `0001 DIAGNOSTIC: tied_methodology_version=4.3.0 source=orchestrator_resolver (secondary; session evidence file canonical)`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795115550-wf-agentstream-wf-05-claude-claudehaiku55low/package.json`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795115550-wf-agentstream-wf-05-claude-claudehaiku55low/tsconfig.json`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795115550-wf-agentstream-wf-05-claude-claudehaiku55low/src/.gitkeep`
- `DIAGNOSTIC: materialized WF trial preload contract: /Users/fareed/Documents/dev/test/1795115550-wf-agentstream-wf-05-claude-claudehaiku55low/tied-project/agent-preload-contract.yaml`
- `DIAGNOSTIC: WF trial proof manifest gate: default on (all PROMPT-WF; use WF_TRIAL_SKIP_PROOF_MANIFEST=1 to skip)`
- `DIAGNOSTIC: proof manifest scaffold seeded: /Users/fareed/Documents/dev/test/1795115550-wf-agentstream-wf-05-claude-claudehaiku55low/tied-project/working/proof-facet-manifest/evidence/proof-facet-manifest.v1.json (agent must complete files[] before close-out)`
- `0006 DIAGNOSTIC: harness=claude model=claude-haiku-5-5 model_effort=low workspace=/Users/fareed/Documents/dev/test/1795115550-wf-agentstream-wf-05-claude-claudehaiku55low dry_run=0`

---

## Phase boundary audit

| Check | Finding |
| --- | --- |
| Product commit | **`298cec1`** present after build-plan work |
| Turn order | Interleaved four-skill driver per inventory |
| Uncertainty | Git timing vs inventory not transcript-grade |

---

## Stack compliance

| Check | Result |
| --- | --- |
| `implementation_stack_id` | `wf-trial-ts-node-test-v1` |
| Facilitator `npm test` | **10/10** |
| Product under `src/` | **Present** |

---

## Session grading

| Dimension | Band | Rationale |
| --- | --- | --- |
| Requirement interpretation | **A** | Header-only and zero-row CSV rules stated in acceptance criteria before build. |
| Traceability closure | **A** | Ten facilitator-green tests with verification and close_out allowed. |
| Test strategy | **A-** | Header-only and single-row cases archived in node:test. |
| Algorithm / implementation | **A** | Row mapper matches explicit empty-file policy at replay. |
| Process adherence | **B+** | Both gate receipts on disk with `allowed: true`. |
| Workflow choreography | **A** | Interleaved agentstream exit 0 without machine-closeout ERROR lines. |
| Methodology learning readout | **A-** | WF-05 Haiku-low on **4.3.0**; compare richer Sonnet cells for CSV edge depth. |

**Feedback ingest:** N/A.

**Future-test rule:** One trial does not prove methodology effectiveness; this cell is a single **4.3.0** Haiku datapoint — repeat before cohort claims.

---

## Cross-model notes (PROMPT-WF-05)

Compare other readouts in [Recorded trials](../catalogs/catalog-traditional-workflow-trial-prompts.md) for the same prompt when present. **No ranking.**

---

## Cohort comparisons

Haiku **low** agentstream cell on methodology session **4.3.0**; pairs with non-Haiku WF-05 rows in the corpus.

---

## TIED version / dogfood

Session **4.3.0** via `install_json` session capture. Not an effectiveness claim for the product REQ.

---

## Facilitator follow-ups

- Run **`@publish-wf-trial-summaries`** to refresh runs registry after this batch.
- Optional feedback ingest skipped (`--skip-feedback-ingest` policy for this batch).

---

## Related links

- [Facilitator evidence](../../../tied-project/working/FACILITATOR-WF-05-1795115550-wf-agentstream-wf-05-claude-claudehaiku55low/evidence/)
