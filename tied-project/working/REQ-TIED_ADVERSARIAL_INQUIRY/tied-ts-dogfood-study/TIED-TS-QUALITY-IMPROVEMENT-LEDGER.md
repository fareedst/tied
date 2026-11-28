# TIED TypeScript quality improvement ledger

**Sub-scope:** `tied-ts-dogfood-study` · **REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]`  
**Policy:** ledger-first — remediate Tier **0–1** or **sponsor_pick** only  
**Machine source:** `tied-bundle/working/REQ-TIED_ADVERSARIAL_INQUIRY/adversarial-inquiry/**/finding-ledger.jsonl`

## Summary (rollup)

| Category | Count |
| --- | ---: |
| Spec / pseudo-code insufficiency | 0 |
| Test–production fidelity gap | 3 |
| Adapter blind spot (`unsupported_adapter`) | 1 |
| Traceability gap (Mode B blocker) | 0 |
| Documentation / operator friction | 1 |

## Rows

| id | tier | module | insufficiency | address | improvement | disposition | sponsor_pick |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TS-AI-001 | 0 | typescript-mode-b slice 5 | Store dogfood not recorded before build-plan | Wave 0 smoke + [store-smoke-evidence.md](evidence/store-smoke-evidence.md) | SC-TTS-WAVE0 documented; Mode B `ok: true` on 3 paths | addressed | N |
| TS-AI-002 | 0 | javascript-evidence-adapter tests | Adapter preflight: 0 behavior obs on unit file (inline Vitest strings, not file-level asserts) | Log as v1 proof boundary; defer adapter v2 | Operators know W0-1 UNRESOLVED is expected for this file shape | confirmed | N |
| TS-AI-003 | 0 | Mode B full inquiry (all W0 runs) | Missing inline/path `production_evidence` → criterion UNRESOLVED | Document in adoption doc §JS sequence step 4 | Smoke distinguishes dispatch pass vs fidelity pass | addressed | N |
| TS-AI-004 | 4 | adoption doc | No JavaScript Mode B operator sequence | Added § in [adversarial-inquiry-adoption.md](../../../docs/adversarial-inquiry-adoption.md) | SC-TTS-ADOPTION-DOC-JS-MODEB partial | addressed | N |
| TS-AI-005 | 1 | Tier 1 modules (pending) | Wave 1 not executed this session | `@build-plan` continue per [inventory/tied-ts-modules.yaml](inventory/tied-ts-modules.yaml) | — | deferred | N |