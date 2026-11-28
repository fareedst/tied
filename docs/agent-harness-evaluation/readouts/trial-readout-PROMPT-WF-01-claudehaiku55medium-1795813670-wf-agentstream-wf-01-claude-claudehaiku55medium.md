# Trial readout: PROMPT-WF-01 → Claude Haiku 5.5 (medium effort) → `1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium`

| Field | Value |
| --- | --- |
| **Recorded** | 2026-11-27 |
| **Touchpoint** | `add-feature` → `refine-plan` → `build-plan` → `close-out` via **`workflow_trial_agentstream wf-01`** (`HARNESS=claude`; **interleaved** four-phase) + facilitator inspection |
| **Trial prompt** | [PROMPT-WF-01](../catalogs/catalog-traditional-workflow-trial-prompts.md#prompt-wf-01) |
| **Model config** | `claude-haiku-5-5` (`medium` effort) |
| **Model slug** | `claude-haiku-5-5` |
| **Harness** | `claude-agentstream-four-phase` |
| **Client root** | `/Users/fareed/Documents/dev/test/1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium` |
| **Factory tag** | `1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium` |
| **Product REQ** | `REQ-SEMVER_SATISFIES` |
| **TIED methodology version (session)** | **4.3.0** — source **`install_json`** — `tied-project/working/REQ-SEMVER_COMPARATOR/evidence/tied-methodology-version.session.v1.json` |
| **SC-DCR-06 readout label** | **`machine_complete (Full)`** — orchestrator **`exit_code: 0`**; facilitator **`19/19`** tests |

Store documentation only; not a catalog `[REQ-*]` token.

---

## Sponsor intent (verbatim)

```text
Build a small TypeScript library with one exported function that checks whether a semantic version string satisfies a simple comparator (e.g. ">=1.2.0"). Include a single script or documented command that runs all tests. No CLI required beyond test runner.
```

---

## RESOLVE (subject)

| Term | Resolution |
| --- | --- |
| Product token | `REQ-SEMVER_COMPARATOR` (facilitator canonical `REQ-SEMVER_SATISFIES`) |
| Stack | `wf-trial-ts-node-test-v1` |
| Depth | CITDP `profile_depth: minimal`, `gate_policy: advisory` |

---

## What was built

- **surface:** TypeScript library under `src/` with node:test coverage (`npm test`).
- **test_command:** facilitator **`19/19`** green at replay (2026-11-27).
- **product_req_confirm:** `REQ-SEMVER_SATISFIES`
- **Stack:** `wf-trial-ts-node-test-v1`; orchestrator **`exit_code: 0`**.
- **Git:** product HEAD **`e110da7`**.

---

## Outcome record

**Implementation outcome:** **Pass (local)** — green at facilitator replay.

**Workflow outcome:** **Complete (machine)** — verification receipt present; orchestrator **`exit_code: 0`**.

**Grading outcome:** **Grade mean (registry compact):** 3.90 · A/A/A/A/B+/A/A.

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
| PLAN | `tied-project/working/REQ-SEMVER_COMPARATOR/PLAN.md` |
| **Interaction inventory** | `tied-project/working/REQ-SEMVER_COMPARATOR/evidence/trial-workflow-interaction-inventory.v1.json` |
| **Orchestrator manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |

**Facilitator verification (store):** [build-plan-verification-evidence.md](../../../tied-project/working/FACILITATOR-WF-01-1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium/evidence/build-plan-verification-evidence.md).

---

## Four-turn table

| Turn | Skill | Outcome (observed) |
| --- | --- | --- |
| 1 | `add-feature` | REQ + PLAN; session methodology **4.3.0** |
| 2 | `refine-plan` | Stack locked `wf-trial-ts-node-test-v1` |
| 3 | `build-plan` | **19/19** GREEN; verification **`allowed: true`** |
| 4 | `close-out` | Machine close_out receipt on disk |

---

## Orchestrator process log

| Field | Value |
| --- | --- |
| **Manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |
| **Exit code** | **`0`** |

**Friction excerpts (stderr):**

- `0001 DIAGNOSTIC: tied_methodology_version=4.3.0 source=orchestrator_resolver (secondary; session evidence file canonical)`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium/package.json`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium/tsconfig.json`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium/src/.gitkeep`
- `DIAGNOSTIC: materialized WF trial preload contract: /Users/fareed/Documents/dev/test/1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium/tied-project/agent-preload-contract.yaml`
- `DIAGNOSTIC: WF trial proof manifest gate: default on (all PROMPT-WF; use WF_TRIAL_SKIP_PROOF_MANIFEST=1 to skip)`
- `DIAGNOSTIC: proof manifest scaffold seeded: /Users/fareed/Documents/dev/test/1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium/tied-project/working/proof-facet-manifest/evidence/proof-facet-manifest.v1.json (agent must complete files[] before close-out)`
- `0007 DIAGNOSTIC: harness=claude model=claude-haiku-5-5 model_effort=medium workspace=/Users/fareed/Documents/dev/test/1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium dry_run=0`

---

## Phase boundary audit

| Check | Finding |
| --- | --- |
| Product commit | **`e110da7`** present after build-plan work |
| Turn order | Interleaved four-skill driver per inventory |
| Uncertainty | Git timing vs inventory not transcript-grade |

---

## Stack compliance

| Check | Result |
| --- | --- |
| `implementation_stack_id` | `wf-trial-ts-node-test-v1` |
| Facilitator `npm test` | **19/19** |
| Product under `src/` | **Present** |

---

## Session grading

| Dimension | Band | Rationale |
| --- | --- | --- |
| Requirement interpretation | **A** | Semver comparator scope locked in refine PLAN with explicit edge cases. |
| Traceability closure | **A** | Nineteen facilitator-green tests and HEAD `e110da7` after close-out path. |
| Test strategy | **A** | Broader comparator and invalid-input coverage than the eight-test low-effort WF-01 cell. |
| Algorithm / implementation | **A** | Implementation matches locked acceptance table at replay. |
| Process adherence | **B+** | Both verification and close_out gate JSON report `allowed: true`. |
| Workflow choreography | **A** | Four-phase interleaved agentstream completed with orchestrator exit 0. |
| Methodology learning readout | **A** | Documents first WF-01 Haiku **medium** agentstream cell on session **4.3.0**. |

**Feedback ingest:** N/A.

**Future-test rule:** One trial does not prove methodology effectiveness; this cell is a single **4.3.0** Haiku datapoint — repeat before cohort claims.

---

## Cross-model notes (PROMPT-WF-01)

Compare other readouts in [Recorded trials](../catalogs/catalog-traditional-workflow-trial-prompts.md) for the same prompt when present. **No ranking.**

---

## Cohort comparisons

Haiku **medium** agentstream cell on methodology session **4.3.0**; pairs with non-Haiku WF-01 rows in the corpus.

---

## TIED version / dogfood

Session **4.3.0** via `install_json` session capture. Not an effectiveness claim for the product REQ.

---

## Facilitator follow-ups

- Run **`@publish-wf-trial-summaries`** to refresh runs registry after this batch.
- Optional feedback ingest skipped (`--skip-feedback-ingest` policy for this batch).

---

## Related links

- [Facilitator evidence](../../../tied-project/working/FACILITATOR-WF-01-1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium/evidence/)
