# TIED TypeScript quality improvement ledger

**Sub-scope:** `tied-ts-dogfood-study` · **REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]`  
**Policy:** ledger-first — remediate Tier **0–1** or **sponsor_pick** only  
**Machine source:** `tied-bundle/working/REQ-TIED_ADVERSARIAL_INQUIRY/adversarial-inquiry/**/finding-ledger.jsonl`

## Summary (rollup)

| Category | Count |
| --- | ---: |
| Spec / pseudo-code insufficiency | 2 |
| Test–production fidelity gap | 9 |
| Adapter blind spot (`unsupported_adapter`) | 1 |
| Traceability gap (Mode B blocker) | 9 |
| Documentation / operator friction | 2 |
| Inventory path / token hygiene | 4 |

### Adapter blind spots (Wave 3 sample)

| Pattern | Evidence | Disposition |
| --- | --- | --- |
| CLI integration tests with sparse top-level `assert.*` | mod-hmep-verify preflight: 1 behavior / 0 unsupported — [wave3-evidence.md](evidence/wave3-evidence.md) | confirmed (v1 proof boundary) |
| Inline-snippet vs file-level assert parsing | TS-AI-002 (Wave 0); unchanged in Tier 3 | confirmed |
| Stale inventory `production_path` / `impl_token` on Tier 3 rows | Wave 3 input corrections documented in evidence | confirmed |

## Rows

| id | tier | module | insufficiency | address | improvement | disposition | sponsor_pick |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TS-AI-001 | 0 | typescript-mode-b slice 5 | Store dogfood not recorded before build-plan | Wave 0 smoke + [store-smoke-evidence.md](evidence/store-smoke-evidence.md) | SC-TTS-WAVE0 documented; Mode B `ok: true` on 3 paths | addressed | N |
| TS-AI-002 | 0 | javascript-evidence-adapter tests | Adapter preflight: 0 behavior obs on unit file (inline Vitest strings, not file-level asserts) | Log as v1 proof boundary; defer adapter v2 | Operators know W0-1 UNRESOLVED is expected for this file shape | confirmed | N |
| TS-AI-003 | 0 | Mode B full inquiry (all W0 runs) | Missing inline/path `production_evidence` → criterion UNRESOLVED | Document in adoption doc §JS sequence step 4 | Smoke distinguishes dispatch pass vs fidelity pass | addressed | N |
| TS-AI-004 | 4 | adoption doc | No JavaScript Mode B operator sequence | Added § in [adversarial-inquiry-adoption.md](../../../docs/adversarial-inquiry-adoption.md) | SC-TTS-ADOPTION-DOC-JS-MODEB partial | addressed | N |
| TS-AI-005 | 1 | Tier 1 modules (batch) | Wave 1 placeholder | Executed as `TS-AI-101`…`108` — [wave1-evidence.md](evidence/wave1-evidence.md) | Wave 1 Pass A closed | addressed | N |
| TS-AI-101 | 1 | mod-ai-checklist-integration | Pass A: no `production_evidence`; preflight 31 behavior / 4 unsupported | Observe; optional Pass B inline evidence | Dispatch `ok: true`, advisory UNRESOLVED (`tts-w1-mod-ai-checklist-integration`) | observed | N |
| TS-AI-102 | 1 | mod-ai-mcp-tool | Pass A fidelity gap; inventory `production_path` phantom file | Correct input JSON → `adversarial-inquiry/core.ts` | Mode B dispatch green; UNRESOLVED | observed | N |
| TS-AI-103 | 1 | mod-checklist-gate-mcp | Inventory `production_path` pointed at non-existent tool file | Input JSON → `checklist-validator.ts` | Mode B dispatch green; UNRESOLVED | observed | N |
| TS-AI-104 | 1 | mod-tied-gate-check | Same stale inventory path pattern | Input JSON → `checklist-validator.ts` | Mode B dispatch green; UNRESOLVED | observed | N |
| TS-AI-105 | 1 | mod-yaml-loader | `traceability_gap`: `REQ-TIED_SETUP` satisfaction criteria missing `criterion_id` | Mode A or REQ criterion_id LEAP (sponsor_pick) | `INVALID_CANONICAL_RECORD` at orchestrator | confirmed | N |
| TS-AI-106 | 1 | mod-yaml-canonicalizer | Same REQ-TIED_SETUP criterion shape blocker | Same as TS-AI-105 | Orchestrator blocked | confirmed | N |
| TS-AI-107 | 1 | mod-consistency-validate | Same REQ-TIED_SETUP criterion shape blocker | Same as TS-AI-105 | Orchestrator blocked | confirmed | N |
| TS-AI-108 | 1 | mod-envelope | `traceability_gap`: IMPL index missing `essence_pseudocode_path` despite sidecar | Link sidecar in IMPL index; align REQ criterion ids | `MISSING_BLOCK` at orchestrator | confirmed | N |
| TS-AI-201 | 2 | mod-agentstream-preflight | `traceability_gap`: REQ missing `traceability.architecture` for Mode B scope loader | Add ARCH edges in REQ detail or Mode A fallback | `MISSING_RECORD` at scope loader | confirmed | N |
| TS-AI-202 | 2 | mod-agentstream-resume | `REQ-AGENTSTREAM` not in project `requirements.yaml` (inventory token stale) | Map to `REQ-AGENTSTREAM_CLAUDE_WF_PARITY` or mint REQ | `MISSING_RECORD` absent token | confirmed | N |
| TS-AI-203 | 2 | mod-checklist-validator | Pass A fidelity gap (126 behavior obs) | Observe; sponsor_pick for Pass B | `ok: true`, UNRESOLVED (`tts-w2-mod-checklist-validator`) | observed | N |
| TS-AI-204 | 2 | mod-dae-citdp-hydration | REQ-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION lacks architecture traceability | Add ARCH traceability or Mode A | `MISSING_RECORD` at scope loader | confirmed | N |
| TS-AI-006 | 3 | Tier 3 modules (batch) | Wave 3 placeholder | Executed as `TS-AI-301`…`302` — [wave3-evidence.md](evidence/wave3-evidence.md) | Wave 3 Pass A closed | addressed | N |
| TS-AI-301 | 3 | mod-hmep-verify | `traceability_gap`: IMPL sidecar lacks procedure/block headings; inventory phantom `verify.ts` | Correct paths/tokens in input JSON; pseudo-code LEAP (`sponsor_pick`) | `MISSING_BLOCK` at orchestrator (`tts-w3-mod-hmep-verify`) | confirmed | N |
| TS-AI-302 | 3 | mod-mps-validate | `traceability_gap`: REQ has no satisfaction criteria; stale IMPL index token in inventory | Map IMPL in inventory; REQ criteria LEAP (`sponsor_pick`) | `MISSING_CRITERION` at orchestrator (`tts-w3-mod-mps-validate`) | confirmed | N |