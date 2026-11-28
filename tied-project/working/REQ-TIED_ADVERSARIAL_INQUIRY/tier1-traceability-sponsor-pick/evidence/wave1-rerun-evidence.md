# Wave 1 Mode B re-run — Tier 1 traceability sponsor_pick

**date:** 2026-11-27  
**sub_scope:** `tier1-traceability-sponsor-pick`  
**charter:** [test-strategy.md](../test-strategy.md)

## YAML changes (Slices 1–2)

| Artifact | Change |
| --- | --- |
| `tied-project/requirements/REQ-TIED_SETUP.yaml` | 25× `criterion_id` (`SC-TIED-SETUP-001`…`025`; disposable row `SC-DISPOSABLE-OUT-PATH`) |
| `tied-project/implementation-decisions.yaml` | `IMPL-REQUEST_EVIDENCE_ENVELOPE.essence_pseudocode_path` |
| `tied-project/implementation-decisions/IMPL-REQUEST_EVIDENCE_ENVELOPE.yaml` | Same `essence_pseudocode_path` (scope loader reads detail record) |
| `tied-project/implementation-decisions/IMPL-REQUEST_EVIDENCE_ENVELOPE-pseudocode.md` | `procedure BUILD/VALIDATE/PATCH_REQUEST_EVIDENCE_ENVELOPE` headings for `scanProcedureBlocks` |
| `tied-project/requirements/REQ-REQUEST_EVIDENCE_ENVELOPE.yaml` | 4× `criterion_id` (unblocked `mod-envelope` after `MISSING_BLOCK` fix) |

## Mode B dispatch (`tied_adversarial_inquiry_run`)

Inputs: [tied-ts-dogfood-study/evidence/wave1/](../../tied-ts-dogfood-study/evidence/wave1/)

| run_id | `ok` | gate `verdict` | Prior blocker |
| --- | --- | --- | --- |
| `tts-w1-mod-yaml-loader` | true | UNRESOLVED | `INVALID_CANONICAL_RECORD` (REQ-TIED_SETUP) |
| `tts-w1-mod-yaml-canonicalizer` | true | UNRESOLVED | same |
| `tts-w1-mod-consistency-validate` | true | UNRESOLVED | same |
| `tts-w1-mod-envelope` | true | UNRESOLVED | `MISSING_BLOCK` → index link + procedure headings + REQ-REQUEST_EVIDENCE_ENVELOPE ids |

## Regression

| Check | Result |
| --- | --- |
| `lint_yaml` (touched project YAML) | pass |
| `cd mcp-server && npm test` | pass |
| `cd mcp-server && npx tsc -b` | pass |
| `tied_validate_consistency` | `ok: true` |

## Success criteria

| ID | Result |
| --- | --- |
| SC-T1-SP-01 | **pass** |
| SC-T1-SP-02 | **pass** (ledger updated) |
| SC-T1-SP-03 | **pass** (Tier 2–3 ledger rows unchanged) |
| SC-T1-SP-04 | **pass** |