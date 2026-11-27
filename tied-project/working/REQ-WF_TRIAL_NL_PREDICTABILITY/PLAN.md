# REQ-WF_TRIAL_NL_PREDICTABILITY (add-feature)

**request_token:** REQ-WF_TRIAL_NL_PREDICTABILITY  
**plan_phase:** pre-implementation  
**depth_tier:** minimal  
**gate_policy:** advisory  
**source_plan_id:** wf_nl_predictability_bb4575ce  

---

## Evidence anchor

Baseline metrics and priorities come from [wf-trial-nl-nondeterminism-and-product-lexicon.md](docs/agent-harness-evaluation/analysis/wf-trial-nl-nondeterminism-and-product-lexicon.md) and reproducible extracts under [wf-trial-nl-nondeterminism-product-lexicon/evidence/](tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/evidence/). Re-run `extract_wf_trial_lexicon.py` after each wave for regression readouts.

**Resolved (sponsor):** Waves **1–4** in one REQ; **advisory** enforcement (`DIAGNOSTIC` + contract tests; no new default hard orchestrator fail).

**Non-goals:** Normalizing paste text in PROMPT-WF catalog blocks; semantic lint of `description`/`rationale`; retroactive mass-rename of historical readouts.

---

## Request (one line)

Increase **predictability of machine-consumed NL** (product REQ ids, satisfaction criteria anchors, readout tables, ambiguity resolutions, IMPL pseudo-code shape) across WF trials while keeping sponsor paste plain English.

---

## Architecture (layers)

```mermaid
flowchart TB
  subgraph facilitator [Store_facilitator]
    Catalog[canonical_product_req_registry]
    Record[record_wf_trial_skill]
  end
  subgraph disposable [Disposable_client]
    Skills[add_feature_refine_plan]
    ProductYAML[product_REQ_detail]
    Pseudo[IMPL_sidecar]
  end
  subgraph orchestrator [Orchestrator]
    Resolver[wf_trial_product_req_inc_sh]
    PhaseGate[phase_handoff_gate]
  end
  subgraph lint [Advisory_lint]
    ProjLint[tied_project_lint]
    Consistency[tied_validate_consistency_extension]
    PseudoVal[pseudocode_validate_hook]
  end
  Catalog --> Skills
  Skills --> ProductYAML
  Resolver --> PhaseGate
  Record --> Catalog
  ProductYAML --> ProjLint
  ProductYAML --> Consistency
  Pseudo --> PseudoVal
```

Reuse existing seams: [`wf_trial_resolve_product_req_token`](scripts/lib/wf-trial-product-req.inc.sh), [`REQ-WF_TRIAL_PHASE_HANDOFF_GATE`](tied-project/requirements/REQ-WF_TRIAL_PHASE_HANDOFF_GATE.yaml), [`trial-readout-grading-rationale-contract.test.mjs`](tools/bootstrap/lib/trial-readout-grading-rationale-contract.test.mjs), MCP [`pseudocode_validate`](mcp-server/README.md).

---

## Wave 1 — Product REQ identity (P0)

| Deliverable | Location / mechanism |
| --- | --- |
| **Canonical registry** | New YAML e.g. [`tied-project/config/wf-trial-canonical-product-req.v1.yaml`](tied-project/config/) — per `PROMPT-WF-01`…`12`: `canonical_product_req`, optional `allowed_aliases[]`, `forbidden_prefixes: [REQ-WF_TRIAL_]`. Seed from evidence `distinct_product_req` (mode per prompt: e.g. WF-09 → `REQ-ORDERED_CONCURRENT_MAP`). |
| **Catalog link** | Extend facilitator index table in [catalog-traditional-workflow-trial-prompts.md](docs/agent-harness-evaluation/catalogs/catalog-traditional-workflow-trial-prompts.md) with **Canonical product REQ (facilitator)** column pointing at registry (not pasted). |
| **Turn-1 naming recipe** | Update [add-feature](tools/bundled-prompt-type-skills/add-feature/SKILL.md) + [refine-plan](tools/bundled-prompt-type-skills/refine-plan/SKILL.md) bundled copies and PLAN header guidance: mint `REQ-*` matching registry stem; forbid `REQ-WF_TRIAL_*` on product work. |
| **Resolver advisory** | Extend [`wf-trial-product-req.inc.sh`](scripts/lib/wf-trial-product-req.inc.sh): after resolve, emit `DIAGNOSTIC: WF_TRIAL_PRODUCT_REQ_CANONICAL_MISMATCH` when token ∉ aliases and ∉ canonical; never block unless future `WF_TRIAL_STRICT_PRODUCT_REQ=1`. |
| **Readout contract** | Extend [record-wf-trial reference.md](tools/bundled-record-wf-trial-skill/reference.md): mandatory **Product REQ** table row; new bootstrap test `trial-readout-product-req-contract.test.mjs` (pattern from grading rationale test). |

**Acceptance (wave 1):** `node --test` for resolver + readout contract; registry covers 10 prompts with ≥1 readout; new readouts pass contract.

---

## Wave 2 — Satisfaction criteria structure (P0–P1)

| Deliverable | Mechanism |
| --- | --- |
| **Lint rule** | New pure module e.g. `mcp-server/src/analysis/satisfaction-criteria-metric-lint.ts` (or bootstrap lib if scope stays WF-only first): flag criteria matching testable patterns (`tests pass`, `npm test`, `CLI`, `library shall`) without `metric`; classify `executable_metric` \| `prose_only` (align [extractor logic](tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/extract_wf_trial_lexicon.py)). |
| **MCP surface** | Wire into [`tied_project_lint`](mcp-server/src/tools/project-operations-mcp.ts) as **advisory** findings (`severity: warn`); optional `tied_validate_consistency` extension flag `include_criteria_metric_lint: true` (default off for backward compat). |
| **Authoring guide** | Short addition to [requirements.md](tied-bundle/docs/requirements.md): stable `id` + `metric` for testable criteria; criterion prefixes optional (`acceptance:`). |
| **WF product path** | When `tied_project_lint` runs on disposable client during record-wf-trial verification, surface criteria warnings in facilitator evidence. |

**Acceptance:** RED tests on fixture REQ YAML (missing metric on testable criterion); existing store REQ files either pass or get documented waivers in test allowlist; post-wave re-extract shows increased `executable_metric` count on **new** product REQs only (store harness baseline optional).

---

## Wave 3 — Readout schema + ambiguity policy (P1)

| Deliverable | Mechanism |
| --- | --- |
| **Readout slots** | Document normative sub-bullets under **What was built** in record-wf-trial reference: `surface`, `test_command`, `product_req_confirm` (repeat token). Contract test checks presence on new readouts (grandfather existing corpus via snapshot allowlist or `recorded_before` field). |
| **RESOLVED_POLICY** | For **PROMPT-WF-02** and **PROMPT-WF-07**, add refine-plan template block to [traditional-four-phase-agentstream.yaml](docs/agent-harness-evaluation/config/traditional-four-phase-agentstream.yaml) turn 2 remainder: fixed headings `Decision` / `Rationale` / `Not guaranteed` + optional enum fields in product REQ detail (`dedupe_policy`, `null_override`) as **recommended** YAML keys (document in catalog WF-02/WF-07 notes). |
| **Parser alignment** | Extend `extract_wf_trial_lexicon.py` to read optional enums if present (analysis only); not blocking. |

**Acceptance:** Contract test on readout sections; orchestrator batch YAML diff reviewed; one dry-run doc in working evidence.

---

## Wave 4 — IMPL pseudo-code predictability (P2, advisory)

| Deliverable | Mechanism |
| --- | --- |
| **Cross-link** | REQ depends on [`REQ-PSEUDOCODE_GRAMMAR_V2_DEFAULT`](tied-project/requirements/REQ-PSEUDOCODE_GRAMMAR_V2_DEFAULT.yaml), [`REQ-PSEUDOCODE_STATIC_ANALYSIS`](tied-project/requirements/REQ-PSEUDOCODE_STATIC_ANALYSIS.yaml); do not fork grammar rules. |
| **WF hook** | After build-plan on orchestrator path, optional advisory call to MCP `pseudocode_validate` on product `IMPL-*-pseudocode.md` when `WF_TRIAL_PSEUDOCODE_ADVISORY=1` (default unset); log `DIAGNOSTIC: WF_TRIAL_PSEUDOCODE_VALIDATE` with SHAPE/coverage summary. Integrate in [`wf-trial-phase-handoff-gate.inc.sh`](scripts/lib/wf-trial-phase-handoff-gate.inc.sh) or verification receipt assist. |
| **Metrics** | Cite wf-vocab FAIL baseline; success = new disposable runs show reduced OOV head-token rate in facilitator evidence (manual spot-check first; no fleet mandate). |

**Acceptance:** Bootstrap test invokes hook with fixture sidecar; advisory-only (exit 0).

---

## TIED artifacts (add-feature outputs)

Create under [`tied-project/working/REQ-WF_TRIAL_NL_PREDICTABILITY/`](tied-project/working/REQ-WF_TRIAL_NL_PREDICTABILITY/):

- `PLAN.md` — waves, enforcement policy, links to analysis doc
- `checklist-tracker.yaml` — `depth_tier: minimal`, `gate_policy: advisory`, `plan_phase: pre-implementation`
- `CITDP-REQ-WF_TRIAL_NL_PREDICTABILITY.yaml` — falsification: “product REQ entropy drops without breaking paste policy”
- `test-strategy.md` — RED matrix per wave (bootstrap `node:test` primary)

Index tokens (to author in build-plan): `REQ-WF_TRIAL_NL_PREDICTABILITY`, `ARCH-WF_TRIAL_NL_PREDICTABILITY`, `IMPL-WF_TRIAL_NL_PREDICTABILITY` (+ optional `IMPL-*` per wave if split keeps modules clear).

---

## Test strategy (plan-mode design)

| Wave | RED targets (examples) |
| --- | --- |
| 1 | `workflow-trial-agentstream-sh.test.mjs` canonical mismatch DIAGNOSTIC; `trial-readout-product-req-contract.test.mjs` |
| 2 | `satisfaction-criteria-metric-lint.test.ts`; `tied_project_lint` integration smoke |
| 3 | `trial-readout-built-section-contract.test.mjs`; batch YAML snapshot |
| 4 | `wf-trial-pseudocode-advisory.test.mjs` |

Full suite: `node --test tools/bootstrap/` + `npm test --prefix mcp-server` where touched.

---

## Implementation order (build-plan)

1. LEAP REQ/ARCH/IMPL + pseudo-code with token comments ([PROC-IMPL_PSEUDOCODE_TOKENS])
2. Wave 1 RED → GREEN → Wave 2 → … → Wave 4
3. Vocab RECORD: **canonical product REQ**, **RESOLVED_POLICY**, **criteria metric lint** in [`tied-project/vocab/`](tied-project/vocab/) (harness-model-eval / project-operations-mcp cross-links)
4. `tied_validate_consistency`; update analysis doc § “Follow-up” with wave status
5. Close-out optional separate `@close-out` after verification gate

---

## Risks (costly choices)

| Risk | Mitigation |
| --- | --- |
| Canonical REQ picks wrong winner per prompt | Registry versioned; aliases preserve history; advisory only |
| Criteria lint noise on legacy REQ | Scope lint to `tied-project/requirements/REQ-*.yaml` excluding `REQ-WF_TRIAL_*` initially, or warn-only globally |
| Wave 4 duplicates pseudo-code program | Hook only; grammar truth stays in REQ-PSEUDOCODE_* |

---

## Handoff (add-feature stop)

**Outputs:** working folder plan artifacts only (this CreatePlan → materialize on sponsor **@build-plan** after optional **@refine-plan**).

**Do next:** `@refine-plan` on [`tied-project/working/REQ-WF_TRIAL_NL_PREDICTABILITY/PLAN.md`](tied-project/working/REQ-WF_TRIAL_NL_PREDICTABILITY/PLAN.md) to freeze canonical registry table per prompt, then `@build-plan`.