# Test strategy — Wave 1 (Tier 1 core MCP)

**Parent:** [test-strategy.md](test-strategy.md) · **CITDP:** [CITDP-tied-ts-dogfood-study.yaml](CITDP-tied-ts-dogfood-study.yaml)  
**Inventory filter:** `tier: 1` in [inventory/tied-ts-modules.yaml](inventory/tied-ts-modules.yaml)

## Wave 1 charter

| Field | Value |
| --- | --- |
| **Modules** | 8 Tier 1 rows (methodology-critical MCP surface) |
| **Mode** | Mode B `tied_adversarial_inquiry_run` |
| **run_id** | `tts-w1-{module_id}` (e.g. `tts-w1-mod-ai-mcp-tool`) |
| **phase** | `verification` (single phase per module; no integrated activation claim) |
| **production_evidence** | **Pass A:** omit (mirror Wave 0; record fidelity gap in ledger). **Pass B (optional):** inline minimal observations only if triage promotes finding |
| **Remediation** | Ledger-first: fix **confirmed** Tier 1 only; no adapter v2 |

## Module matrix (Wave 1)

| module_id | test_path | request_token | impl_token |
| --- | --- | --- | --- |
| `mod-ai-checklist-integration` | `mcp-server/src/adversarial-inquiry/checklist-integration.test.ts` | REQ-TIED_ADVERSARIAL_INQUIRY | IMPL-TIED_ADVERSARIAL_INQUIRY |
| `mod-ai-mcp-tool` | `mcp-server/src/tools/adversarial-inquiry-mcp.test.ts` | REQ-TIED_ADVERSARIAL_INQUIRY | IMPL-TIED_ADVERSARIAL_INQUIRY |
| `mod-checklist-gate-mcp` | `mcp-server/src/tools/checklist-gate-mcp.test.ts` | REQ-TIED_CHECKLIST_GATE_ENFORCEMENT | IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT |
| `mod-tied-gate-check` | `mcp-server/src/tools/tied-gate-check-mcp.test.ts` | REQ-TIED_CHECKLIST_GATE_ENFORCEMENT | IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT |
| `mod-yaml-loader` | `mcp-server/src/yaml-loader.test.ts` | REQ-TIED_SETUP | IMPL-TIED_FILES |
| `mod-yaml-canonicalizer` | `mcp-server/src/yaml-canonicalizer.test.ts` | REQ-TIED_SETUP | IMPL-TIED_FILES |
| `mod-consistency-validate` | `mcp-server/src/consistency-validate-consistency.binding.test.ts` | REQ-TIED_SETUP | IMPL-TIED_FILES |
| `mod-envelope` | `mcp-server/src/request-evidence-envelope/request-evidence-envelope.test.ts` | REQ-REQUEST_EVIDENCE_ENVELOPE | IMPL-REQUEST_EVIDENCE_ENVELOPE |

## Per-module procedure (build-plan)

1. Adapter preflight on `test_path` → record behavior/failure/unsupported counts in ledger `evidence` column.
2. Write `evidence/wave1/{module_id}-mode-b-input.json` (template below).
3. `npm run build --prefix mcp-server`
4. `tied-cli.sh tied_adversarial_inquiry_run @evidence/wave1/{module_id}-mode-b-input.json`
5. Ledger row: `disposition: observed` → triage → `confirmed` | `deferred` | `waived`
6. If **confirmed** Tier 1: remediate (test/TDD or doc) → `-rerun` suffix; update `address` + `improvement`

## JSON template

```json
{
  "mode": "project",
  "project_root": "/Users/fareed/Documents/dev/chatgpt/stdd",
  "tied_base_path": "/Users/fareed/Documents/dev/chatgpt/stdd/tied-project",
  "repository_root": "/Users/fareed/Documents/dev/chatgpt/stdd",
  "request_token": "<from matrix>",
  "impl_token": "<from matrix>",
  "test_path": "<from matrix>",
  "production_path": "<from inventory production_path>",
  "policy": "advisory",
  "phase": "verification",
  "run_id": "tts-w1-<module_id>"
}
```

## Success criteria (Wave 1)

| ID | Criterion |
| --- | --- |
| W1-SC-01 | All 8 modules have `evidence/wave1/*-mode-b-input.json` |
| W1-SC-02 | All 8 modules have ≥1 ledger row with matching `run_id` |
| W1-SC-03 | `mcp-server` `npm test` + `tsc -b` pass after any Tier 1 fix |
| W1-SC-04 | No Tier 1 fix without `confirmed` disposition |

## Failure handling

| Outcome | Ledger `insufficiency` | Action |
| --- | --- | --- |
| `MISSING_RECORD` | `traceability_gap` | Mode A fallback or fix ARCH edge; do not hand-edit gates |
| `ok: false` at loader | `mode_b_dispatch_failure` | Blocker row; fix input paths |
| Advisory `UNRESOLVED` | `test_production_fidelity_gap` | Expected on Pass A; Pass B optional |

## Evidence artifact

Rollup: `evidence/wave1-evidence.md` (counts, verdict summary, link to finding-ledger excerpts).