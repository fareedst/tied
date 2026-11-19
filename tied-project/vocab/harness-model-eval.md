# Harness model evaluation (HMEP) (canonical)

**Scope:** `@tied/harness-eval`, stream-json and manifest ingestion, configuration fingerprints, HMEP store layout, and M1 proof boundaries for token metrics vs workflow trial readouts.

**Traceability:** [REQ-TIED_HARNESS_MODEL_EVAL_PLATFORM](../requirements/REQ-TIED_HARNESS_MODEL_EVAL_PLATFORM.yaml) · [REQ-TIED_HARNESS_PLATFORM_TAXONOMY](../requirements/REQ-TIED_HARNESS_PLATFORM_TAXONOMY.yaml) (sponsor harness vs model labels; HMEP uses **harness profile** dimension) · [ARCH-TIED_HARNESS_MODEL_EVAL_PLATFORM](../architecture-decisions/ARCH-TIED_HARNESS_MODEL_EVAL_PLATFORM.yaml) · [IMPL-TIED_HARNESS_MODEL_EVAL_PLATFORM](../implementation-decisions/IMPL-TIED_HARNESS_MODEL_EVAL_PLATFORM.yaml)

**See also:** [`routing.md`](routing.md) (row **2c**) · [`domain-references.md`](domain-references.md) · [`harness-platform-taxonomy.md`](harness-platform-taxonomy.md) · [`harness-metering-canary.md`](harness-metering-canary.md) · [`agentstream.md`](agentstream.md) · [`quality-assurance.md`](quality-assurance.md) · [PLAN.md](../working/REQ-TIED_HARNESS_MODEL_EVAL_PLATFORM/PLAN.md)

---

## Canonical terms

| Preferred term | Meaning |
| --- | --- |
| **HARNESS_EVAL_STORE** | Default eval store root under `tied-bundle/reports/harness-eval/`. |
| **harness-eval** | CLI and package normalizing Cursor/Claude telemetry and workflow orchestrator manifests into comparable rows. |
| **manifest-only import** | Import trial metadata without JSONL; token numeric fields remain `null` until stream-json is present. |
| **configuration fingerprint** | SHA-256 over stable harness, model, and effort fields for idempotent comparison. |
| **origin_id** | Idempotent key for a single token observation row in the eval store. |
| **proof boundary** | Token and harness-eval metrics are not merged into `@record-wf-trial` prose grading in HMEP M1. |
| **engineering-suite-v1** | Named harness-eval suite scenario family for engineering workflow fixtures. |
| **SC-HMEP-M1** | HMEP milestone 1 scope boundary: store schema, import paths, and explicit non-implications vs facilitator readouts. |
| **SC-HMEP-M2** | Pricing catalog, schema v2 cost columns, suite verifiers (`token_present`), and `report cohort` CLI. |
| **SC-HMEP-M3** | Billing ledger import, schema v3 provider/actual cost columns, `report reconcile` (file-backed; no live APIs). |
| **SC-HMEP-M4** | Committed regression baselines and `replay batch` historical import manifest. |
| **billing ledger** | Operator YAML under `docs/demos/harness-eval/billing/` keyed by `trial_id`; opt-in via `billing import --ledger`. |
| **regression baseline** | Committed metrics manifest under `docs/demos/harness-eval/baselines/` with content-integrity hash. |
| **replay manifest** | Batch import list under `docs/demos/harness-eval/replay/` (`harness-eval-replay-manifest-v1`). |
| **baseline bind** | Match expectation to trial via `wf_id` + `harness` (optional `model_slug` / `trial_id` pin). |
| **list-price-v1** | Committed USD/MTok catalog under `docs/demos/harness-eval/pricing/`. |
| **WF_TRIAL_HMEP_CAPTURE** | Env set by `workflow_trial_range` (default-on) so agentstream persists agent NDJSON for HMEP; opt-out `WF_TRIAL_SKIP_HMEP_CAPTURE=1`. |
| **range HMEP import** | Post-cell `harness-eval events import` with `--jsonl` paths under client `evidence/stream-json/`. |
| **stream-json capture path** | `tied-project/working/wf-trial-orchestrator-run/evidence/stream-json/turn-{NNN}.jsonl` on disposable clients. |

## Boundaries

- Workflow trial **session grading** remains under **`/record-wf-trial`** vocabulary; HMEP supplies **token metrics** and import receipts, not substitute grades.
- **`tied_validate_consistency`** and checklist gates are unchanged by harness-eval ingest.

## External harness arena (MCHC compose)

[AWS Labs multi-coding-harness-compare](https://github.com/awslabs/multi-coding-harness-compare) (**AWS-reported**) runs **three vendor harnesses** on one task and scores implementations with **Strands Evals**—a **harness-adjacent bench**, not TIED implement-complete proof.

| Arena artifact | HMEP / TIED compose rule |
| --- | --- |
| Strands judge report | **`not_measured`** for TIED effectiveness unless evaluation cohort |
| Arena SQLite / export JSON | Client evidence only; optional scoped HMEP ingest via **`add-feature`** |
| Configuration fingerprint | Use HMEP **configuration fingerprint** only for comparable **harness-eval** rows when client normalizes fields |
| Strands acceptance pass | **Does not** substitute **`tied_verify`** |

Compose guide: [aws-mchc-harness-arena-compose.md](../../tied-bundle/docs/aws-mchc-harness-arena-compose.md) ([REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](../requirements/REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml)) · comparison: [MCHC × TIED](../../docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md).

## Alphabetical index

| Term | Section |
| --- | --- |
| configuration fingerprint | Canonical terms |
| engineering-suite-v1 | Canonical terms |
| external harness arena | External harness arena (MCHC compose) |
| harness-eval | Canonical terms |
| HARNESS_EVAL_STORE | Canonical terms |
| manifest-only import | Canonical terms |
| origin_id | Canonical terms |
| proof boundary | Canonical terms |
| baseline bind | Canonical terms |
| billing ledger | Canonical terms |
| replay manifest | Canonical terms |
| regression baseline | Canonical terms |
| SC-HMEP-M1 | Canonical terms |
| SC-HMEP-M3 | Canonical terms |
| SC-HMEP-M2 | Canonical terms |
| SC-HMEP-M4 | Canonical terms |
| range HMEP import | Canonical terms |
| stream-json capture path | Canonical terms |
| WF_TRIAL_HMEP_CAPTURE | Canonical terms |
