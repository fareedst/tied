# Analysis spec (freeze before first extractor run)

**Status at refine:** thresholds and field-inventory rules are **draft-frozen** — change only by `@refine-plan` before build. Build step records sha256 of this file in `evidence/extract-manifest.json`.

## Corpus (counts at refine)

| Source | Match rule | Count (refine) |
| --- | --- | --- |
| Trial readouts | `docs/agent-harness-evaluation/readouts/trial-readout-PROMPT-WF-*.md` | 223 (refine estimate); **207** at build (`extract-manifest.json`) |
| Facilitator prompts | `PROMPT-WF-01` … `PROMPT-WF-12` in catalog | 12 |
| Harness REQ | `tied-project/requirements/REQ-WF_TRIAL*.yaml` | 36 |
| Harness ARCH | `tied-project/architecture-decisions/ARCH-WF_TRIAL*.yaml` | 36 |
| Harness IMPL | `tied-project/implementation-decisions/IMPL-WF_TRIAL*.yaml` | 36 |
| Pseudo-code sidecars | `IMPL-WF_TRIAL*-pseudocode.md` | 35 |

## Field inventory rules (dimension A)

For each field in [detail-files-schema.md](../../../tied-bundle/docs/detail-files-schema.md) § REQ / ARCH / IMPL:

| Classification | Meaning |
| --- | --- |
| `machine_checked` | Enforced by canonical lint, index/detail sync, or `tied_validate_consistency` (cite which) |
| `nl_only` | Prose with no semantic correctness gate |
| `partial` | Mixed (e.g. `essence_pseudocode`: token refs checked; block prose not) |

Build step emits `evidence/field-inventory.json` and copies summary table into the analysis doc.

## Stability verdict rules (dimension C)

Frozen thresholds (Q3 in PLAN):

1. **Stable domain lexicon (per prompt id):** Let `L` = lemma set extracted from catalog body for that prompt (normalized lower-case alphanumerics, min length 3). For each prompt with ≥3 readouts, **PASS** if ≥90% of `L` appears in ≥80% of readouts for that prompt (lemma matched in readout sponsor intent or “What was built” section).
2. **Unstable product REQ identifier:** For each prompt with ≥5 readouts, flag if **distinct** `Product REQ` values > 1 and no readout in the set documents supersession. Flag is **Observation**, not a harness FAIL.

## Harness NL sample (dimension D)

- Sample size: **all** `satisfaction_criteria.criterion` strings in harness REQ YAML (36 files) plus **10% stratified** `description` fields — recorded in spec at build if counts shift.
- Classify each criterion: `executable_metric` | `token_dense` | `prose_only`.

## Extractor outputs

| File | Content |
| --- | --- |
| `evidence/readout-product-req-index.jsonl` | One JSON object per readout: path, prompt_id, product_req, harness, model_slug, parse_errors |
| `evidence/extract-readout-stability.json` | Per-prompt aggregates for thresholds 1–2 |
| `evidence/extract-catalog-lexicon.json` | Per-prompt catalog lemma sets |
| `evidence/extract-harness-nl-sample.json` | Harness criterion classifications |

No timestamps in JSON (deterministic re-run).