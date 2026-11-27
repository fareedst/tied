# REQ-WF_TRIAL_NL_PREDICTABILITY — refine-plan pass 1

**Date:** 2026-11-27  
**plan_phase:** pre-implementation → **build-plan ready**  
**depth_tier:** minimal · **gate_policy:** advisory  

---

## Frozen canonical product REQ (facilitator registry)

Source: readout corpus mode per `extract-readout-stability.json` (commit `89d284df`); WF-11/WF-12 provisional until first readouts land.

| PROMPT-WF | Canonical product REQ | Corpus readouts | Distinct ids (baseline) |
| --- | --- | ---: | ---: |
| 01 | `REQ-SEMVER_SATISFIES` | 42 | 11 |
| 02 | `REQ-STDIN_LINE_DEDUP_CLI` | 22 | 14 |
| 03 | `REQ-PRODUCER_CONSUMER_WIRING` | 21 | 4 |
| 04 | `REQ-REQ_MARKER_ORPHAN_SCAN` | 17 | 12 |
| 05 | `REQ-CSV_ROW_MAPPER` | 23 | 7 |
| 06 | `REQ-TOKEN_BUCKET_RATE_LIMITER` | 13 | 2 |
| 07 | `REQ-CONFIG_LAYERED_LOADER` | 14 | 8 |
| 08 | `REQ-TINY_STATE_MACHINE` | 17 | 10 |
| 09 | `REQ-ORDERED_CONCURRENT_MAP` | 15 | 3 |
| 10 | `REQ-CSV_SUMMARY_CLI` | 21 | 2 |
| 11 | `REQ-TOKEN_FILTER_AGGREGATE` | 0 | — |
| 12 | `REQ-STDIN_COMMAND_DISPATCH` | 0 | — |

**Machine registry:** [`tied-project/config/wf-trial-canonical-product-req.v1.yaml`](../../config/wf-trial-canonical-product-req.v1.yaml) (`allowed_aliases[]` = historical readout tokens; `forbidden_prefixes: [REQ-WF_TRIAL_]` on product work).

**Enforcement:** advisory — `DIAGNOSTIC: WF_TRIAL_PRODUCT_REQ_CANONICAL_MISMATCH`; optional `WF_TRIAL_STRICT_PRODUCT_REQ=1` (future).

---

## Locked stack

| Layer | Choice |
| --- | --- |
| Tests | `node --test` under `tools/bootstrap/`; MCP unit tests when `mcp-server/` touched |
| Registry | YAML v1 under `tied-project/config/` |
| Resolver | `wf-trial-product-req.inc.sh` + `wf-trial-canonical-product-req.mjs` |
| Lint | `satisfaction-criteria-metric-lint.ts` via `tied_project_lint` (warn) |

---

## Artifacts materialized this pass

- `checklist-tracker.yaml` (slim WF disposable shape)
- `CITDP-REQ-WF_TRIAL_NL_PREDICTABILITY.yaml`
- `test-strategy.md`
- This refine pass + frozen table above

**Next:** `@build-plan` — LEAP indexes, waves 1→4 per [PLAN.md](./PLAN.md).