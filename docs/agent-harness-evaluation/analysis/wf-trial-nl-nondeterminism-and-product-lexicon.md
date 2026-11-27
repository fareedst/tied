# WF-trial natural language, determinism, and product lexicon

| Field | Value |
| --- | --- |
| **Purpose** | State what TIED validators fix vs what stays **non-deterministic** in REQ/ARCH/IMPL, and what the **WF-trial readout corpus** shows about **product** (non-harness) language at the paste boundary |
| **Evidence** | `tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/evidence/` (deterministic JSON/JSONL; `extract_wf_trial_lexicon.py`) |
| **Plan** | [PLAN.md](../../tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/PLAN.md) |
| **Recorded** | 2026-11-27 |
| **Disclaimer** | Store documentation only — not a `[REQ-*]` token, not a maturity score |

---

## Thesis (tested)

**Assumption:** TIED records are a **two-layer** artifact: an **envelope** (token IDs, YAML shape, index/detail linkage, traceability graph, pseudo-code **token references**) that tooling can make repeatable, and a **semantic prose** layer (descriptions, rationales, satisfaction criteria wording, agent-minted **product** `REQ-*` names) that stays high-entropy across disposable runs even when product tests pass.

**Observation:** `tied_validate_consistency` and related checks prove index/detail/pseudo-code **integrity and traceability**, not product correctness, performance, or NL equivalence ([processes.md](../../../tied-bundle/docs/processes.md) — scope note at line 351).

**Observation:** Facilitator **PROMPT-WF-01…12** text in the [traditional workflow catalog](../catalogs/catalog-traditional-workflow-trial-prompts.md) is fixed and intentionally **excludes** TIED tokens from paste (catalog lines 26–27). Store-side **`REQ-WF_TRIAL_*`** harness requirements are comparatively stable and often anchor criteria to **`node --test`** / **`npm test`** metrics.

**Observation:** **Product** `REQ-*` tokens parsed from readouts for the same prompt id vary widely (see stability table). That variability is **not** a TIED consistency failure; it is expected NL + naming freedom at the paste → refine boundary.

---

## Corpus

| Source | Scope | Count (build) |
| --- | --- | --- |
| Trial readouts | `docs/agent-harness-evaluation/readouts/trial-readout-PROMPT-WF-*.md` | **207** |
| All readouts | `trial-readout-*.md` under `readouts/` | 223 (16 are **PROMPT-GF-*** / custom — **excluded** by plan glob) |
| Catalog prompts | PROMPT-WF-01…12 | 12 |
| Harness REQ | `tied-project/requirements/REQ-WF_TRIAL*.yaml` | 36 |
| Parse failures | Missing **Product REQ** table row | **2** (listed in `evidence/extract-parse-failures.json`) |

**Open question:** PROMPT-WF-11 and PROMPT-WF-12 have **no** trial readouts on disk yet (catalog entries exist).

---

## Deterministic envelope vs semantic prose

Summary from `evidence/field-inventory.json` (full field list per [detail-files-schema.md](../../../tied-bundle/docs/detail-files-schema.md)).

### REQ detail fields

| Class | Examples |
| --- | --- |
| **machine_checked** | `traceability`, `related_requirements`, `dependencies` (token graphs) |
| **partial** | `category`, `priority`, `status`, `satisfaction_criteria` (sorted shape; **criterion text unchecked**), `metadata` |
| **nl_only** | `name`, `description`, `rationale` |

### ARCH / IMPL detail fields

| Class | Examples |
| --- | --- |
| **machine_checked** | `cross_references`, `traceability`, `related_decisions` |
| **partial** | `status`, `code_locations`, `token_coverage`, `validation_evidence` |
| **nl_only** | `decision`, `rationale`, `implementation_approach` |

### IMPL `essence_pseudocode`

**partial** — MCP/consistency tooling checks **token references** in block comments; block prose, head verbs, and contract wording are **not** semantically gated. **Observation:** [wf-vocab-structure-analysis RESULTS.md](../../tied-project/non-tied-plans/wf-vocab-structure-analysis/RESULTS.md) reports all four structural/vocab checks **FAIL** on harness pseudo-code (complementary measurement; not repeated here).

---

## Harness vs product REQ taxonomy

| Column | Role | Typical token pattern | Stability |
| --- | --- | --- | --- |
| **Harness** | Store trial fixtures, orchestrator, matrix tooling | `REQ-WF_TRIAL_*` | High (store-authored, machine-gated criteria) |
| **Product** | Disposable client feature under test | `REQ-SEMVER_*`, `REQ-CSV_*`, … | Low across runs (agent minting) |
| **Paste** | Sponsor remainder turn 1 | Plain English in catalog ` ```text ` blocks | Fixed per PROMPT-WF-NN |

**Observation:** Some readouts record ambiguous product tokens (e.g. `REQ-UNKNOWN` or harness-shaped names on product rows). Treat as facilitator metadata quality, not envelope drift.

---

## Harness NL sample (store-side criteria)

From `evidence/extract-harness-nl-sample.json` (155 `satisfaction_criteria.criterion` rows across harness REQ files):

| Classification | Count | Meaning |
| --- | ---: | --- |
| **executable_metric** | 34 | `metric` cites `node --test`, `npm test`, or similar |
| **prose_only** | 121 | Criterion without executable metric anchor |
| **token_dense** | 0 | ≥2 embedded `[REQ-*]`/`REQ-*` in criterion+metric |

**Observation:** Even harness criteria are mostly **prose-first**; a minority bind directly to commands. Product REQ text in disposable clients (not mined from YAML in this pass) remains NL-heavy by construction.

---

## Readout stability (product identifiers and domain lemmas)

Frozen thresholds: `analysis-spec.md` (90% catalog lemmas in 80% of runs per prompt; unstable id flag when ≥5 readouts and >1 product REQ without cohort **supersedes** note).

| Prompt | Readouts | Distinct product `REQ-*` | Lemma stability | Unstable id flag |
| --- | ---: | ---: | --- | --- |
| WF-01 | 42 | 11 | pass | no (cohort has **supersedes** notes) |
| WF-02 | 22 | 14 | **fail** | **yes** |
| WF-03 | 21 | 4 | pass | no |
| WF-04 | 17 | 12 | pass | no |
| WF-05 | 23 | 7 | pass | no |
| WF-06 | 13 | 2 | pass | **yes** |
| WF-07 | 14 | 8 | pass | **yes** |
| WF-08 | 17 | 10 | pass | no |
| WF-09 | 15 | 3 | pass | no |
| WF-10 | 21 | 2 | pass | no |
| WF-11 | 0 | — | n/a | no |
| WF-12 | 0 | — | n/a | no |

**Observation:** **PROMPT-WF-01** shows **eleven** distinct product REQ strings (`REQ-SEMVER_COMPARATOR`, `REQ-SEMVER_SATISFIES`, …) despite a single catalog paste — high naming entropy with passing implementations.

**Observation:** **PROMPT-WF-02** fails the lemma heuristic: dedupe policy vocabulary in sponsor text does not surface consistently in readout sections (sparse lemma overlap), while identifier entropy remains high.

**Assumption:** Catalog lemma extraction (lower-case tokens, length ≥3, stoplist) is a **proxy** for domain vocabulary, not a linguistic ground truth.

---

## Synthesis: what we can infer about non-TIED terms

1. **Closed facilitator vocabulary at paste** — twelve fixed English prompts; stress labels and `maps_to` demo tokens are facilitator-side, not pasted (**Observation**).
2. **Open agent vocabulary at minting** — product `REQ-*` strings and criteria wording vary by run even when workflow tests pass (**Observation**).
3. **Separation by design** — paste excludes TIED tokens; WF trials therefore encode “NL meets vocab” at **refine/orchestrator** boundaries, not in turn-1 paste (**Observation**; catalog policy).
4. **Validators bound determinism** — consistency tools stabilize **graphs and references**, not semantic equivalence of prose (**Observation**; [processes.md](../../../tied-bundle/docs/processes.md)).
5. **Word-cloud / token tooling** — ideas in root `TODO.md` remain **deferred**; this doc is analytical evidence only (**Deferred decision**).

---

## Relation to wf-vocab-structure-analysis

| Study | Question | Verdict (published) |
| --- | --- | --- |
| [wf-vocab RESULTS](../../tied-project/non-tied-plans/wf-vocab-structure-analysis/RESULTS.md) | Closed pseudo-code head vocabulary + block shape? | All four checks **FAIL** |
| **This doc** | NL fields + paste + product REQ stability? | Envelope/prose split supported; product REQ entropy **high** on most prompts |

**Unknown:** [wf-vocab-structure-analysis-v2](../../tied-project/non-tied-plans/wf-vocab-structure-analysis-v2/) — not required for this analysis.

---

## Limitations

- Readout parser requires a **Product REQ** metadata row; two files lack it (`extract-parse-failures.json`).
- Lemma stability uses catalog→readout substring overlap, not embeddings or human rubrics.
- Disposable client YAML (product REQ **files**) was not bulk-mined — conclusions use **readout metadata** only.
- Integrated adversarial inquiry was **not** run (`depth_tier: minimal`).

---

## Verification

| Check | Result |
| --- | --- |
| Extractor double-run | **Pass** — byte-identical `extract-readout-stability.json` and `readout-product-req-index.jsonl` |
| Spot audit (10 readouts, seed 42) | **Pass** — Product REQ and prompt id match |
| TIED YAML pollution | **Pass** — no edits under `tied-project/requirements*`, `architecture-decisions*`, `implementation-decisions*`, `semantic-tokens.yaml` |
| Spec fingerprint | `evidence/extract-manifest.json` → `analysis_spec_sha256` |

Command: `python3 tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/extract_wf_trial_lexicon.py`

---

## Documentation self-check

Claims in **Verification** and corpus counts are tied to `evidence/*` artifacts and the extractor source. Assumptions and open questions are labeled in section headings. **Follow-up (2026-11-27):** [REQ-WF_TRIAL_NL_PREDICTABILITY](../../tied-project/requirements/REQ-WF_TRIAL_NL_PREDICTABILITY.yaml) shipped advisory registry (`tied-project/config/wf-trial-canonical-product-req.v1.yaml`), resolver DIAGNOSTIC, readout contracts, criteria metric lint, RESOLVED_POLICY batch adjunct — re-run extractor after new trials.

**Do next:** extend corpus when WF-11/WF-12 readouts land; compare `distinct_product_req` counts on **new** readouts post-registry.

---

## Related links

- [Traditional workflow trial catalog](../catalogs/catalog-traditional-workflow-trial-prompts.md)
- [Trial runs registry](../registries/traditional-workflow-trial-runs-registry.md)
- [Detail files schema](../../../tied-bundle/docs/detail-files-schema.md)
- [Documentation principles](../../../tied-bundle/docs/documentation-principles.md)