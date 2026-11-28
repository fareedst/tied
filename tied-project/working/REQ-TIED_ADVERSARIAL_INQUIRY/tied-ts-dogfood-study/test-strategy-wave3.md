# Test strategy — Wave 3 (Tier 3 statistical sample)

**Parent:** [test-strategy.md](test-strategy.md) · **Inventory:** `tier: 3` in [inventory/tied-ts-modules.yaml](inventory/tied-ts-modules.yaml)

## Wave 3 charter

| Field | Value |
| --- | --- |
| **Modules** | 2 Tier 3 rows (100% of Tier 3 inventory; exceeds ≥15% sample floor) |
| **Mode** | Mode B Pass A (no `production_evidence`) |
| **run_id** | `tts-w3-{module_id}` |
| **phase** | `verification` |
| **Remediation** | Observe-only; **no** Tier 3 fixes without `sponsor_pick` |

## Module matrix

| module_id | test_path | request_token | impl_token | production_path |
| --- | --- | --- | --- | --- |
| `mod-hmep-verify` | `mcp-server/packages/harness-eval/src/cli/verify.test.ts` | REQ-TIED_HARNESS_MODEL_EVAL_PLATFORM | IMPL-TIED_HARNESS_MODEL_EVAL_PLATFORM | `mcp-server/packages/harness-eval/src/cli/main.ts` (inventory had phantom `verify.ts`) |
| `mod-mps-validate` | `mcp-server/packages/markdown-process-semantics/src/validate.test.ts` | REQ-TIED_MARKDOWN_PROCESS_SEMANTICS | IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE | `mcp-server/packages/markdown-process-semantics/src/validate.ts` |

## Per-module procedure

Same as [test-strategy-wave1.md](test-strategy-wave1.md) with `evidence/wave3/{module_id}-mode-b-input.json`.

## Success criteria

| ID | Criterion |
| --- | --- |
| W3-SC-01 | All Tier 3 inventory modules (2) have `evidence/wave3/*-mode-b-input.json` |
| W3-SC-02 | Ledger `TS-AI-301`…`302` with matching `run_id` |
| W3-SC-03 | Ledger summary includes **adapter blind spots** rollup for Wave 3 |
| W3-SC-04 | `wave3-evidence.md` rollup committed in build slice |
| W3-SC-05 | No Tier 3 product fix without `sponsor_pick` |