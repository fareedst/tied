# Plan: WF-trial NL nondeterminism and product lexicon

**Slug:** `wf-trial-nl-nondeterminism-product-lexicon`  
**Prompt type:** `refine-plan` (linked Cursor plan `wf_nl_nondeterminism_0a94390f`)  
**plan_phase:** `post-build`  
**Track:** non-TIED research — hand off to **`@non-tied-build`** (not `@build-plan`).

**Jev plan-skills adjunct:** skipped — `tied_jev_vocab_shadow` readiness `locally_skipped` (`local_bridge_failed`); keyword PRELOAD authoritative (`external-investigation-mcp` only in shadow; harness readouts routed via `harness-model-eval` / `project-operations-mcp` in refine).

**Plan process tools adjunct (DAE):** skipped — read-only corpus mining; no product CRAP or diff-scoped gate.

---

## Request (restated)

Explain what remains **non-deterministic** when REQ/ARCH/IMPL are stored as **schema-stable objects** whose prose uses TIED vocabulary and token IDs; treat **WF-trial natural language** as an observable record of how constraints cross the **paste boundary** (plain product text → TIED-shaped records); **infer** what the existing trial corpus shows about **non-TIED terms** (domain/product language vs harness `REQ-WF_TRIAL_*` stack); deliver a **thesis**, **evidence artifacts**, and a **committed analysis document** under `docs/agent-harness-evaluation/analysis/`.

---

## Refine outcomes (Touchpoint 1 — RESOLVE)

**PRELOAD:** `tied-project/vocab/harness-model-eval.md`, `tied-project/vocab/pseudocode-and-citdp.md`, `tied-project/vocab/tied-methodology.md`.

| Term | Resolved meaning |
| --- | --- |
| **Envelope (deterministic layer)** | Token IDs, index/detail linkage, sorted lists, YAML shape, traceability graph, pseudo-code **token reference** checks — not product correctness |
| **Semantic prose (non-deterministic layer)** | Free-text REQ/ARCH/IMPL fields and agent-minted **product** `REQ-*` names from the same paste |
| **Paste boundary** | Sponsor text in PROMPT-WF-01…12 (catalog); excludes facilitator `maps_to` TIED-DEMO-* columns from paste |
| **Harness stack** | Store-authored `REQ-WF_TRIAL_*` / `ARCH-WF_TRIAL_*` / `IMPL-WF_TRIAL_*` (methodology trial fixtures) |
| **Product projection** | Per-run minted product REQ and criteria wording recorded in trial readouts and disposable client trees |
| **Full readout corpus** | All files matching `docs/agent-harness-evaluation/readouts/trial-readout-PROMPT-WF-*.md` (**223** files at refine time) |

**Adversarial / assurance (recorded):** `depth_tier: minimal`, `gate_policy: advisory`, `profile_depth: minimal` — integrated adversarial inquiry not activated (read-only analysis; no auth/network persistence in scope).

### Sponsor decisions (safe defaults where open)

| # | Question | Decision |
| --- | --- | --- |
| Q1 | Track slug folder + evidence in git? | **Yes, tracked.** Primary deliverable and reproducible JSON/JSONL live in-repo; no gitignore hide (contrast: `wf-vocab-structure-analysis` experimental Q2). |
| Q2 | Extractor implementation | **Python 3** in slug folder (`extract_wf_trial_lexicon.py`), matching `wf-vocab-structure-analysis/analyze.py` convention. |
| Q3 | Readout scope | **Full corpus** (all PROMPT-WF readouts under `readouts/`). |
| Q4 | Harness artifact counts | Reuse exact counts from [wf-vocab `analysis-spec.md`](../wf-vocab-structure-analysis/analysis-spec.md): REQ 36, ARCH 36, IMPL YAML 36, sidecars 35, working dirs 41. |
| Q5 | Optional “What was built” lemma tokenization | **Phase-2 optional** in build; not blocking publish of analysis doc. |
| Q6 | `wf-vocab-structure-analysis-v2` | **Cite only** in analysis § Relation; do not block this plan on v2 build. v1 FAIL verdicts remain the pseudo-code structure anchor. |
| Q7 | TIED YAML mutations | **Excluded** — no writes under `tied-project/requirements*`, `architecture-decisions*`, `implementation-decisions*`, or `semantic-tokens.yaml`. |
| Q8 | Optional empty-token CITDP | **Written at refine** — `CITDP-wf-trial-nl-nondeterminism-product-lexicon.yaml` with `tied_tokens_new: []`. |

---

## Thesis (working — to be tested, not assumed)

TIED records are a **two-layer** artifact:

| Layer | Mostly deterministic? | What validators enforce |
| --- | --- | --- |
| **Envelope** | Yes | Token IDs, filenames, index `detail_file` links, sorted token lists, YAML shape per [detail-files-schema.md](../../../tied-bundle/docs/detail-files-schema.md), `tied_validate_consistency` traceability and pseudo-code **token references** ([processes.md](../../../tied-bundle/docs/processes.md) — explicitly **not** product correctness) |
| **Semantic prose** | No | Free-text `description`, `decision`, `rationale.*`, `satisfaction_criteria.criterion`, `implementation_approach` bullets; agent paraphrase across disposable runs; **minted product REQ names** for the same pasted prompt |

**WF-trial inference hypothesis:** Facilitator-controlled **PROMPT-WF-01…12** text defines a **small, stable non-TIED domain lexicon** while **agent-authored TIED projections** (product `REQ-*`, criteria wording, symbol names) stay **high-entropy** even when behavior tests pass. Harness metadata (`REQ-WF_TRIAL_*`) is comparatively stable because it is store-authored and machine-gated.

Complements (does not replace) [wf-vocab-structure-analysis RESULTS.md](../wf-vocab-structure-analysis/RESULTS.md) (pseudo-code head tokens **not** a closed vocabulary — all four checks FAILED). This plan targets **NL fields + paste-boundary product terms + readout corpus**.

```mermaid
flowchart LR
  subgraph deterministic [Deterministic_envelope]
    Schema[detail_files_schema]
    Tokens[REQ_ARCH_IMPL_IDs]
    Trace[traceability_graph]
    Val[tied_validate_consistency]
  end
  subgraph nondeterministic [Non_deterministic_semantics]
    NL[NL_fields_in_YAML]
    Paste[PROMPT_WF_paste]
    Mint[agent_minted_product_REQ]
    CodeNames[src_and_test_symbols]
  end
  Paste --> Mint
  Mint --> NL
  Tokens --> Val
  NL -.-> Val
```

---

## Slug and outputs

| Artifact | Path |
| --- | --- |
| Plan track | `tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/` (`PLAN.md`, `test-strategy.md`, `analysis-spec.md`, `CITDP-*.yaml`, `checklist-tracker.yaml`, `evidence/`) |
| Deterministic extraction | `evidence/extract-*.json`, `evidence/readout-product-req-index.jsonl` |
| **Primary deliverable** | [docs/agent-harness-evaluation/analysis/wf-trial-nl-nondeterminism-and-product-lexicon.md](../../../docs/agent-harness-evaluation/analysis/wf-trial-nl-nondeterminism-and-product-lexicon.md) per [documentation-principles.md](../../../tied-bundle/docs/documentation-principles.md) (Assumption / Observation / Unknown labels) |

**Do next:** optional `@non-tied-close` (build complete 2026-11-27).

---

## Evidence sources

1. **Paste boundary:** [catalog-traditional-workflow-trial-prompts.md](../../../docs/agent-harness-evaluation/catalogs/catalog-traditional-workflow-trial-prompts.md) — PROMPT-WF-01…12; paste policy; facilitator `maps_to` (not in paste).
2. **Harness stack:** 36× REQ/ARCH/IMPL `REQ-WF_TRIAL_*` detail YAML + 35 pseudo-code sidecars (counts per wf-vocab spec).
3. **Run projections:** all `docs/agent-harness-evaluation/readouts/trial-readout-PROMPT-WF-*.md` (**223**) and [traditional-workflow-trial-runs-registry.md](../../../docs/agent-harness-evaluation/registries/traditional-workflow-trial-runs-registry.md).
4. **Validator boundary:** [detail-files-schema.md](../../../tied-bundle/docs/detail-files-schema.md), `tied_validate_consistency` scope in [processes.md](../../../tied-bundle/docs/processes.md), adversarial LLM nondeterminism framing in [tied-adversarial-inquiry-plan.md](../../../docs/tied-adversarial-inquiry-plan.md) §11.8 (analogy only).
5. **Prior measurement:** wf-vocab v1 FAIL verdicts; optional pointer to v2 plan if unbuilt.

**Excluded:** mutating project TIED YAML; methodology `tied-bundle/` edits; disposable client trees except as cited paths in readouts.

---

## Analysis dimensions (build phase)

### A. Deterministic vs non-deterministic field inventory

Table in `analysis-spec.md` + analysis doc: each REQ/ARCH/IMPL detail field → machine-checked (Y/N/partial) vs NL-only, with validator citations from schema and consistency tool scope.

**IMPL `essence_pseudocode`:** token references checked; block prose and head verbs partial (per wf-vocab gap).

### B. Facilitator-fixed product lexicon (catalog)

Domain term sets per PROMPT-WF-NN; stress labels as **Observation** (grading metadata, not paste).

### C. Non-TIED term stability (readout mining)

Script (read-only): glob readouts; parse table row **Product REQ**, filename prompt id, harness/model when present.

**Verdict rules (frozen in `analysis-spec.md` before run):**

- **Stable lexicon:** ≥90% of catalog-extracted domain lemmas for a prompt appear in ≥80% of runs for that prompt (thresholds tunable only by re-plan).
- **Unstable identifiers:** more than one distinct product REQ token per prompt with ≥5 readouts, unless readout cites supersession (**Observation**, not TIED failure).

### D. NL inside `REQ-WF_TRIAL_*` (harness)

Sample criteria strings: TIED token density vs executable metrics (`node --test …`) vs prose-only; contrast with product REQ text from readouts only.

### E. Synthesis

Tagged Assumption / Observation / Open question: closed facilitator vocabulary; open agent vocabulary at minting; paste excludes TIED by design; implications for TODO word-cloud ideas (defer tooling).

---

## Build steps (`@non-tied-build`)

1. Finalize `analysis-spec.md` (field matrix rules + frozen thresholds); sha256 fingerprint in evidence.
2. Implement `extract_wf_trial_lexicon.py` — inputs: catalog, readout glob, registry markdown; outputs under `evidence/`.
3. Run field inventory (read-only MCP/doc quotes; no MCP writes).
4. Draft and publish analysis doc (sections per plan draft).
5. Run verification per `test-strategy.md`.
6. Update `evidence/session-handoff.md` checkboxes; optional `@non-tied-close` if sponsor requests commit.

---

## Risks

| Risk | Mitigation |
| --- | --- |
| Readout format drift | Fail loud per file; list parse failures in evidence |
| Harness vs product REQ confusion | Two-column taxonomy in analysis doc |
| Over-claiming determinism | Cite validator limits from processes.md |
| Circularity with wf-vocab frozen set | Product lexicon independent of pseudo-code head-token rules |

## Distinction from related plans

- [wf-vocab-structure-analysis](../wf-vocab-structure-analysis/PLAN.md): pseudo-code **structure**; this plan: **NL + paste + product identifiers**.
- [reddit-wf-trials-corpus](../reddit-wf-trials-corpus/PLAN.md): outreach narrative; this plan: epistemic thesis for methodology readers.