# Test strategy — Wave 2 (Tier 2 agentstream / DAE / validator)

**Parent:** [test-strategy.md](test-strategy.md) · **Inventory:** `tier: 2` in [inventory/tied-ts-modules.yaml](inventory/tied-ts-modules.yaml)

## Wave 2 charter

| Field | Value |
| --- | --- |
| **Modules** | 4 Tier 2 rows (inventory) |
| **Mode** | Mode B Pass A (no `production_evidence`) |
| **run_id** | `tts-w2-{module_id}` |
| **phase** | `verification` |
| **Remediation** | Ledger-first; **sponsor_pick** only for Tier 2 fixes |

## Module matrix

| module_id | test_path | request_token | impl_token | production_path |
| --- | --- | --- | --- | --- |
| `mod-agentstream-preflight` | `mcp-server/packages/agentstream/src/jev-harness-preflight.test.ts` | REQ-TIED_JEV_DECISION_COPROCESSOR | IMPL-TIED_JEV_DECISION_COPROCESSOR | `mcp-server/packages/agentstream/src/jev-harness-preflight.ts` |
| `mod-agentstream-resume` | `mcp-server/packages/agentstream/src/checklist-resume-config.test.ts` | REQ-TIED_DURABLE_CHECKLIST_CONTROLLER | IMPL-TIED_DURABLE_CHECKLIST_CONTROLLER | `mcp-server/packages/agentstream/src/checklist-resume-config.ts` |
| `mod-checklist-validator` | `mcp-server/src/checklist-validator.test.ts` | REQ-TIED_CHECKLIST_GATE_ENFORCEMENT | IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT | `mcp-server/src/checklist-validator.ts` |
| `mod-dae-citdp-hydration` | `mcp-server/src/dae/citdp-gate-hydration.test.ts` | REQ-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION | IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT | `mcp-server/src/dae/citdp-gate-hydration.ts` |

**Deferred (PLAN mention, not in inventory):** `instruction-contract` agentstream tests — Wave 2.5 or inventory amend.

## Per-module procedure

Same as [test-strategy-wave1.md](test-strategy-wave1.md) with `evidence/wave2/{module_id}-mode-b-input.json`.

## Success criteria

| ID | Criterion |
| --- | --- |
| W2-SC-01 | All 4 modules have `evidence/wave2/*-mode-b-input.json` |
| W2-SC-02 | Ledger `TS-AI-201`…`204` with matching `run_id` |
| W2-SC-03 | No Tier 2 fix without `sponsor_pick` |
| W2-SC-04 | `wave2-evidence.md` rollup committed in build slice |