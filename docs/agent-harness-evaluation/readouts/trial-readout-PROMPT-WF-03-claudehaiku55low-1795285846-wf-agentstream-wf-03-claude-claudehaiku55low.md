# Trial readout: PROMPT-WF-03 → Claude Haiku 5.5 (low effort) → `1795285846-wf-agentstream-wf-03-claude-claudehaiku55low`

| Field | Value |
| --- | --- |
| **Recorded** | 2026-11-27 |
| **Touchpoint** | `add-feature` → `refine-plan` → `build-plan` → `close-out` via **`workflow_trial_agentstream wf-03`** (`HARNESS=claude`; **interleaved** four-phase) + facilitator inspection |
| **Trial prompt** | [PROMPT-WF-03](../catalogs/catalog-traditional-workflow-trial-prompts.md#prompt-wf-03) |
| **Model config** | `claude-haiku-5-5` (`low` effort) |
| **Model slug** | `claude-haiku-5-5` |
| **Harness** | `claude-agentstream-four-phase` |
| **Client root** | `/Users/fareed/Documents/dev/test/1795285846-wf-agentstream-wf-03-claude-claudehaiku55low` |
| **Factory tag** | `1795285846-wf-agentstream-wf-03-claude-claudehaiku55low` |
| **Product REQ** | `REQ-PRODUCER_CONSUMER_WIRING` |
| **TIED methodology version (session)** | **4.3.0** — source **`install_json`** — `tied-project/working/REQ-PRODUCER_CONSUMER_WIRING/evidence/tied-methodology-version.session.v1.json` |
| **SC-DCR-06 readout label** | **`partial_tier_b`** — orchestrator **`exit_code: 0`**; facilitator **`4/4`** tests |

Store documentation only; not a catalog `[REQ-*]` token.

---

## Sponsor intent (verbatim)

```text
Build two small library modules (producer and consumer) and a separate wiring module that connects them. Prove the connection with an automated test that does not start a graphical UI. Keep business logic out of any CLI entry file; add a minimal CLI only if needed to run tests.
```

---

## RESOLVE (subject)

| Term | Resolution |
| --- | --- |
| Product token | `REQ-PRODUCER_CONSUMER_WIRING` (facilitator canonical `REQ-PRODUCER_CONSUMER_WIRING`) |
| Stack | `wf-trial-ts-node-test-v1` |
| Depth | CITDP `profile_depth: minimal`, `gate_policy: advisory` |

---

## What was built

- **surface:** TypeScript library under `src/` with node:test coverage (`npm test`).
- **test_command:** facilitator **`4/4`** green at replay (2026-11-27).
- **product_req_confirm:** `REQ-PRODUCER_CONSUMER_WIRING`
- **Stack:** `wf-trial-ts-node-test-v1`; orchestrator **`exit_code: 0`**.
- **Git:** product HEAD **`6252d7e`**.

---

## Outcome record

**Implementation outcome:** **Pass (local)** — green at facilitator replay.

**Workflow outcome:** **Partial (machine tier B)** — verification receipt present; orchestrator **`exit_code: 0`**.

**Grading outcome:** **Grade mean (registry compact):** 3.09 · B+/B+/B/B/B/B/B.

---

## Completion signals (three-way)

| Signal | Status | Notes |
| --- | --- | --- |
| **Machine close_out** | **partial** | **partial** — no `close_out-*.json` under `gates/` (tier B diagnostic) |
| **Process contract** | **partial** | Phase handoffs and inventory on disk; advisory gate policy |
| **Adherence ledger** | **partial** | Not re-run in this facilitator pass |
| **Orchestrator** | **pass** | **`exit_code: 0`** |

---

## TIED db capture + workflow inventory

| Artifact | Location |
| --- | --- |
| PLAN | `tied-project/working/REQ-PRODUCER_CONSUMER_WIRING/PLAN.md` |
| **Interaction inventory** | `tied-project/working/REQ-PRODUCER_CONSUMER_WIRING/evidence/trial-workflow-interaction-inventory.v1.json` |
| **Orchestrator manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |

**Facilitator verification (store):** [build-plan-verification-evidence.md](../../../tied-project/working/FACILITATOR-WF-03-1795285846-wf-agentstream-wf-03-claude-claudehaiku55low/evidence/build-plan-verification-evidence.md).

---

## Four-turn table

| Turn | Skill | Outcome (observed) |
| --- | --- | --- |
| 1 | `add-feature` | REQ + PLAN; session methodology **4.3.0** |
| 2 | `refine-plan` | Stack locked `wf-trial-ts-node-test-v1` |
| 3 | `build-plan` | **4/4** GREEN; verification **`allowed: true`** |
| 4 | `close-out` | Tier B — no `gates/close_out-*.json` |

---

## Orchestrator process log

| Field | Value |
| --- | --- |
| **Manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |
| **Exit code** | **`0`** |

**Friction excerpts (stderr):**

- `0001 DIAGNOSTIC: tied_methodology_version=4.3.0 source=orchestrator_resolver (secondary; session evidence file canonical)`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795285846-wf-agentstream-wf-03-claude-claudehaiku55low/package.json`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795285846-wf-agentstream-wf-03-claude-claudehaiku55low/tsconfig.json`
- `DIAGNOSTIC: WF trial stack seeded: /Users/fareed/Documents/dev/test/1795285846-wf-agentstream-wf-03-claude-claudehaiku55low/src/.gitkeep`
- `DIAGNOSTIC: materialized WF trial preload contract: /Users/fareed/Documents/dev/test/1795285846-wf-agentstream-wf-03-claude-claudehaiku55low/tied-project/agent-preload-contract.yaml`
- `DIAGNOSTIC: WF trial proof manifest gate: default on (all PROMPT-WF; use WF_TRIAL_SKIP_PROOF_MANIFEST=1 to skip)`
- `DIAGNOSTIC: proof manifest scaffold seeded: /Users/fareed/Documents/dev/test/1795285846-wf-agentstream-wf-03-claude-claudehaiku55low/tied-project/working/proof-facet-manifest/evidence/proof-facet-manifest.v1.json (agent must complete files[] before close-out)`
- `0006 DIAGNOSTIC: harness=claude model=claude-haiku-5-5 model_effort=low workspace=/Users/fareed/Documents/dev/test/1795285846-wf-agentstream-wf-03-claude-claudehaiku55low dry_run=0`

---

## Phase boundary audit

| Check | Finding |
| --- | --- |
| Product commit | **`6252d7e`** present after build-plan work |
| Turn order | Interleaved four-skill driver per inventory |
| Uncertainty | Git timing vs inventory not transcript-grade |

---

## Stack compliance

| Check | Result |
| --- | --- |
| `implementation_stack_id` | `wf-trial-ts-node-test-v1` |
| Facilitator `npm test` | **4/4** |
| Product under `src/` | **Present** |

---

## Session grading

| Dimension | Band | Rationale |
| --- | --- | --- |
| Requirement interpretation | **B+** | Producer/consumer modules named in PLAN but binding depth is minimal. |
| Traceability closure | **B+** | Four facilitator-green tests and commit `6252d7e`; thin composition proof surface. |
| Test strategy | **B** | Unit-style wiring test present; no separate composition contract file cohort. |
| Algorithm / implementation | **B** | Modules run at replay but scope is smaller than richer WF-03 peers. |
| Process adherence | **B** | Verification gate only; no persisted close_out receipt on disk. |
| Workflow choreography | **B** | Workflow finished with exit 0 and four interleaved turns logged. |
| Methodology learning readout | **B** | Honest thin WF-03 cell for composition-label follow-up, not effectiveness proof. |

**Feedback ingest:** N/A.

**Future-test rule:** One trial does not prove methodology effectiveness; this cell is a single **4.3.0** Haiku datapoint — repeat before cohort claims.

---

## Cross-model notes (PROMPT-WF-03)

Compare other readouts in [Recorded trials](../catalogs/catalog-traditional-workflow-trial-prompts.md) for the same prompt when present. **No ranking.**

---

## Cohort comparisons

Haiku **low** agentstream cell on methodology session **4.3.0**; pairs with non-Haiku WF-03 rows in the corpus.

---

## TIED version / dogfood

Session **4.3.0** via `install_json` session capture. Not an effectiveness claim for the product REQ.

---

## Facilitator follow-ups

- Run **`@publish-wf-trial-summaries`** to refresh runs registry after this batch.
- Optional feedback ingest skipped (`--skip-feedback-ingest` policy for this batch).

---

## Related links

- [Facilitator evidence](../../../tied-project/working/FACILITATOR-WF-03-1795285846-wf-agentstream-wf-03-claude-claudehaiku55low/evidence/)
