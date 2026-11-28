# Wave 1 — Tier 1 Mode B Pass A

**date:** 2026-11-27  
**sub_scope:** tied-ts-dogfood-study / wave-1  
**charter:** [test-strategy-wave1.md](../test-strategy-wave1.md)

## Preconditions

- `npm run build` under `mcp-server/` — pass
- Inputs: [evidence/wave1/](wave1/)
- Pass A: no inline `production_evidence` (advisory UNRESOLVED expected on successful dispatch)

## Adapter preflight (`parseJavascriptTestEvidence`)

| module_id | behavior | failure | `unsupported_adapter` |
| --- | ---: | ---: | ---: |
| mod-ai-checklist-integration | 31 | 1 | 4 |
| mod-ai-mcp-tool | 29 | 0 | 0 |
| mod-checklist-gate-mcp | 8 | 0 | 0 |
| mod-tied-gate-check | 12 | 0 | 0 |
| mod-yaml-loader | 25 | 1 | 0 |
| mod-yaml-canonicalizer | 86 | 0 | 0 |
| mod-consistency-validate | 10 | 0 | 0 |
| mod-envelope | 61 | 0 | 1 |

## Mode B dispatch (`tied_adversarial_inquiry_run`)

| run_id | `ok` | gate `verdict` / error | findings (report) | Notes |
| --- | --- | --- | ---: | --- |
| `tts-w1-mod-ai-checklist-integration` | true | UNRESOLVED | 36 | Pass A fidelity gap |
| `tts-w1-mod-ai-mcp-tool` | true | UNRESOLVED | 33 | `production_path` corrected to `core.ts` (inventory had phantom `.ts`) |
| `tts-w1-mod-checklist-gate-mcp` | true | UNRESOLVED | 1526 | `production_path` → `checklist-validator.ts` |
| `tts-w1-mod-tied-gate-check` | true | UNRESOLVED | 1530 | same production binding |
| `tts-w1-mod-yaml-loader` | false | `INVALID_CANONICAL_RECORD` | — | `REQ-TIED_SETUP` criteria lack `criterion_id` on most rows |
| `tts-w1-mod-yaml-canonicalizer` | false | `INVALID_CANONICAL_RECORD` | — | same REQ blocker |
| `tts-w1-mod-consistency-validate` | false | `INVALID_CANONICAL_RECORD` | — | same REQ blocker |
| `tts-w1-mod-envelope` | false | `MISSING_BLOCK` | — | `IMPL-REQUEST_EVIDENCE_ENVELOPE` index lacks `essence_pseudocode_path` |

Artifacts (last run wins per `run_id`): `tied-bundle/working/REQ-TIED_ADVERSARIAL_INQUIRY/adversarial-inquiry/phase-verification/`.

## Success criteria

| ID | Result |
| --- | --- |
| W1-SC-01 | **pass** — 8 input JSON files |
| W1-SC-02 | **pass** — ledger `TS-AI-101`…`108` |
| W1-SC-03 | **pass** — no Tier 1 product fix applied this slice |
| W1-SC-04 | **pass** — no fix without `confirmed` |

## Wave 1 verdict

**Operational batch complete.** Five modules reached advisory `UNRESOLVED` (expected Pass A). Three modules blocked at orchestrator (REQ criterion ids, IMPL sidecar link) — logged as **confirmed** traceability gaps; remediation deferred per ledger-first (no REQ/IMPL mass edit without sponsor_pick).