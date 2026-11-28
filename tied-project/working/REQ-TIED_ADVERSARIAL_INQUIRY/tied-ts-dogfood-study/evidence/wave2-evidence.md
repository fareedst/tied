# Wave 2 — Tier 2 Mode B Pass A

**date:** 2026-11-27  
**sub_scope:** tied-ts-dogfood-study / wave-2  
**charter:** [test-strategy-wave2.md](../test-strategy-wave2.md)

## Preconditions

- `pre_implementation` gate — **allowed: true** (minimal)
- `npm run build` under `mcp-server/` — pass
- Pass A: no inline `production_evidence`

## Adapter preflight

| module_id | behavior | failure | `unsupported_adapter` |
| --- | ---: | ---: | ---: |
| mod-agentstream-preflight | 19 | 0 | 2 |
| mod-agentstream-resume | 3 | 1 | 0 |
| mod-checklist-validator | 126 | 0 | 0 |
| mod-dae-citdp-hydration | 20 | 0 | 0 |

## Mode B dispatch

| run_id | `ok` | result | findings |
| --- | --- | --- | ---: |
| `tts-w2-mod-agentstream-preflight` | false | `MISSING_RECORD` — REQ-TIED_JEV_DECISION_COPROCESSOR has no architecture traceability | — |
| `tts-w2-mod-agentstream-resume` | false | `MISSING_RECORD` — `REQ-AGENTSTREAM` absent from `requirements.yaml` | — |
| `tts-w2-mod-checklist-validator` | true | advisory `UNRESOLVED` | 1644 |
| `tts-w2-mod-dae-citdp-hydration` | false | `MISSING_RECORD` — REQ-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION has no architecture traceability | — |

Inputs: [evidence/wave2/](wave2/).

## Success criteria

| ID | Result |
| --- | --- |
| W2-SC-01 | **pass** — 4 input JSON files |
| W2-SC-02 | **pass** — ledger `TS-AI-201`…`204` |
| W2-SC-03 | **pass** — no Tier 2 fixes |
| W2-SC-04 | **pass** — this rollup |

## Verdict

**Wave 2 operational batch complete.** One module reached advisory `UNRESOLVED`. Three blocked at scope loader (`MISSING_RECORD` / absent REQ) — **confirmed** traceability gaps; Mode A or REQ/ARCH LEAP deferred (`sponsor_pick` for Tier 2). Instruction-contract agentstream tests **not** in inventory — deferred to inventory amend.

## Regression

Not re-run (no product changes). Prior Wave 0/1 battery green on 2026-11-27.