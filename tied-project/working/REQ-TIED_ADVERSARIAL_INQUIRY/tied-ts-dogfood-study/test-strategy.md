# Test strategy — TIED TS adversarial inquiry dogfood study

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · sub-scope `tied-ts-dogfood-study`  
**CITDP:** [CITDP-tied-ts-dogfood-study.yaml](CITDP-tied-ts-dogfood-study.yaml)

## Scope note (plan mode)

This sub-scope **does not author new RED product tests** in refine-plan. Verification is **operational**: Mode B inquiry runs, ledger triage, regression commands. Tier 0–1 **remediation** may add tests via normal TDD during `@build-plan` when a ledger row is confirmed.

## Module boundaries

| Boundary | Role |
| --- | --- |
| Study operator | `tied-cli.sh tied_adversarial_inquiry_run`, inventory maintainer |
| javascript adapter | Read-only evidence extraction (`javascript-evidence-adapter.ts`) |
| Ledger | `TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md` (committed) |
| Machine artifacts | `tied-bundle/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/adversarial-inquiry/phase-*/` |

## Inventory verification (Wave 0b)

| ID | Check | Expected |
| --- | --- | --- |
| INV1 | `inventory/tied-ts-modules.yaml` lists each Tier 0–1 module with `test_path`, `production_path`, `score`, `tier` | File validates with `lint_yaml` |
| INV2 | Tier 1 count | 8–10 modules |
| INV3 | Total selected | 25–40 modules |
| INV4 | Adapter preflight field `unsupported_adapter_ratio` per module | Documented for wave ordering |

## Wave 0 — Tier 0 smoke (closes typescript-mode-b slice 5)

| ID | `test_path` | Expected |
| --- | --- | --- |
| W0-1 | `mcp-server/src/adversarial-inquiry/javascript-evidence-adapter.test.ts` | Mode B ok; `javascript-node-test` provenance; ≥1 behavior observation |
| W0-2 | `mcp-server/src/adversarial-inquiry/javascript-project-scope-loader.test.ts` | Profile `javascript`; scope loader ok |
| W0-3 | `mcp-server/src/adversarial-inquiry/project-orchestrator.test.ts` | Orchestrator dispatch; advisory UNRESOLVED acceptable on unlisted assert |

**Mode B payload template** (replace paths/tokens per module):

```json
{
  "mode": "project",
  "project_root": "/Users/fareed/Documents/dev/chatgpt/stdd",
  "repository_root": "/Users/fareed/Documents/dev/chatgpt/stdd",
  "request_token": "REQ-TIED_ADVERSARIAL_INQUIRY",
  "impl_token": "IMPL-TIED_ADVERSARIAL_INQUIRY",
  "test_path": "mcp-server/src/adversarial-inquiry/javascript-evidence-adapter.test.ts",
  "production_path": "mcp-server/src/adversarial-inquiry/javascript-evidence-adapter.ts",
  "policy": "advisory",
  "run_id": "tts-w0-smoke-001",
  "activation": { "phase": "verification" }
}
```

Evidence: `evidence/store-smoke-evidence.md` with observation counts mirroring [csharp client-smoke §B](../csharp-mode-b/evidence/client-smoke-evidence.md).

## Wave 1 — Tier 1 bounded commands

For each Tier 1 module in inventory:

1. `npm run build --prefix mcp-server`
2. `tied-cli.sh tied_adversarial_inquiry_run @evidence/wave1/{module}-mode-b-input.json`
3. Append ledger row `disposition: observed` then triage to `confirmed` | `deferred`
4. On confirmed Tier 0–1: remediate + `run_id` suffix `-rerun`

**Regression after each wave:**

```bash
cd mcp-server && npm test && npx tsc -b
```

## Wave 2–3 — sampling

| Wave | Depth | Ledger requirement |
| --- | --- | --- |
| 2 | integrated (one test per submodule) | Row per submodule; `sponsor_pick` for fixes |
| 3 | minimal | Sample ≥15% Tier 3 inventory; summary section **adapter blind spots** |
| 4 | synthesis | Ledger study rollup + adoption § store dogfood — [test-strategy-wave4.md](test-strategy-wave4.md) |

## Mode A fallback

When Mode B returns `MISSING_RECORD` / ARCH gap:

- Record ledger `insufficiency: traceability_gap`
- Optional Mode A with block-scoped graph ([adoption doc](../../../docs/adversarial-inquiry-adoption.md))
- Do not hand-edit gate receipts

## Security

- Repository-relative paths only; no test runner execution (adapter reads source text).
- `project_root` confined to stdd store root for this study.

## Study complete (verification battery)

```bash
cd mcp-server && npm test
cd mcp-server && npx tsc -b
.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_validate_consistency '{}'
```

Optional: `sub-adversarial-inquiry-pass` only if sponsor opts into integrated activation for this sub-scope.