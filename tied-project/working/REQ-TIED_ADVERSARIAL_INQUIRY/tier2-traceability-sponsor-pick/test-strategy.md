# Test strategy — Tier 2 traceability sponsor_pick

**Sub-scope:** `tier2-traceability-sponsor-pick`  
**Charter:** Clear Mode B scope-loader blockers `TS-AI-201`, `202`, `204`.

## Preconditions

| ID | Check |
| --- | --- |
| PRE-01 | `mcp-server` builds (`npm run build`) |
| PRE-02 | `TIED_BASE_PATH` → `tied-project/` |
| PRE-03 | Tier 1 slice complete (`206504dc`) |
| PRE-04 | Dogfood [wave2 Mode B inputs](../tied-ts-dogfood-study/evidence/wave2/) paths stable |

## Slices and verification

### Slice 1 — REQ traceability.architecture

| Step | Action | Pass |
| --- | --- | --- |
| S1-01 | `REQ-TIED_JEV_DECISION_COPROCESSOR.yaml` includes `traceability.architecture` with `ARCH-TIED_JEV_DECISION_COPROCESSOR` | loader selects ARCH |
| S1-02 | `REQ-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION.yaml` includes `traceability.architecture` with `ARCH-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION` | loader selects ARCH |
| S1-03 | Each REQ lists matching `traceability.implementation` for Mode B `impl_token` | consistent with inputs |
| S1-04 | `lint_yaml` on touched REQ detail files | valid |

### Slice 2 — Inventory remap (TS-AI-202)

| Step | Action | Pass |
| --- | --- | --- |
| S2-01 | `inventory/tied-ts-modules.yaml` `mod-agentstream-resume` uses `REQ-TIED_DURABLE_CHECKLIST_CONTROLLER` / `IMPL-TIED_DURABLE_CHECKLIST_CONTROLLER` | no `REQ-AGENTSTREAM` |
| S2-02 | `mod-agentstream-resume-mode-b-input.json` matches inventory tokens | same REQ/IMPL |
| S2-03 | `test-strategy-wave2.md` charter table updated | aligned |

### Slice 3 — Mode B re-run (Pass A)

| module_id | run_id (reuse) | Expected after fix |
| --- | --- | --- |
| mod-agentstream-preflight | `tts-w2-mod-agentstream-preflight` | `ok: true` (UNRESOLVED advisory OK) |
| mod-agentstream-resume | `tts-w2-mod-agentstream-resume` | `ok: true` |
| mod-dae-citdp-hydration | `tts-w2-mod-dae-citdp-hydration` | `ok: true` |

Commands: `tied-cli.sh tied_adversarial_inquiry_run @…/mod-*-mode-b-input.json`.

Record: `evidence/wave2-rerun-evidence.md`

**Regression spot-check:** `mod-checklist-validator` — expect unchanged `ok: true` (not a ledger row in this slice).

### Slice 4 — Regression and TIED gates

| Command | Pass |
| --- | --- |
| `cd mcp-server && npm test` | green |
| `cd mcp-server && npx tsc -b` | green |
| `tied_validate_consistency` | `ok: true` |

## Success criteria

| ID | Statement |
| --- | --- |
| SC-T2-SP-01 | Three Wave 2 blocker modules dispatch without `MISSING_RECORD` at scope loader |
| SC-T2-SP-02 | Ledger rows `TS-AI-201`, `202`, `204` show `sponsor_pick: Y` and disposition **addressed** |
| SC-T2-SP-03 | No Tier 3 ledger rows modified; `TS-AI-203` unchanged |
| SC-T2-SP-04 | `tied_validate_consistency` passes after YAML/inventory edits |

## Out of scope

- Tier 3 pseudo-code / criterion mass edits (`301`…`302`)
- JavaScript adapter v2 (`TS-AI-002`)
- Pass B for `mod-checklist-validator` (`TS-AI-203`)
- Integrated checklist activation (`depth_tier` stays **minimal**)