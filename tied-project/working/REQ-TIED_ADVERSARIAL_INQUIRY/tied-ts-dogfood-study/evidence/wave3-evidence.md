# Wave 3 — Tier 3 statistical sample (Mode B Pass A)

**date:** 2026-11-27  
**sub_scope:** tied-ts-dogfood-study / wave-3  
**charter:** [test-strategy-wave3.md](../test-strategy-wave3.md)

## Sample coverage

| Metric | Value |
| --- | --- |
| Tier 3 inventory count | 2 |
| Modules sampled | 2 (100%; exceeds ≥15% floor) |

## Preconditions

- `npm run build` under `mcp-server/` — pass
- Pass A: no inline `production_evidence`
- Inputs: [evidence/wave3/](wave3/)

## Adapter preflight (`parseJavascriptTestEvidence`)

| module_id | behavior | failure | `unsupported_adapter` |
| --- | ---: | ---: | ---: |
| mod-hmep-verify | 1 | 0 | 0 |
| mod-mps-validate | 13 | 0 | 0 |

## Mode B dispatch (`tied_adversarial_inquiry_run`)

| run_id | `ok` | error / verdict | Notes |
| --- | --- | --- | --- |
| `tts-w3-mod-hmep-verify` | false | `MISSING_BLOCK` — `IMPL-TIED_HARNESS_MODEL_EVAL_PLATFORM` sidecar has no procedure/block headings | After correcting phantom `verify.ts` → `cli/main.ts` and IMPL token |
| `tts-w3-mod-mps-validate` | false | `MISSING_CRITERION` — `REQ-TIED_MARKDOWN_PROCESS_SEMANTICS` has no satisfaction criteria | After correcting IMPL token → `IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE` |

**First-pass blockers (inventory hygiene, corrected in input JSON):**

| module | initial blocker | correction |
| --- | --- | --- |
| mod-hmep-verify | `MISSING_FILE` — phantom `verify.ts` | `production_path` → `cli/main.ts`; `impl_token` → `IMPL-TIED_HARNESS_MODEL_EVAL_PLATFORM` |
| mod-mps-validate | `MISSING_RECORD` — absent `IMPL-TIED_MARKDOWN_PROCESS_SEMANTICS` | `impl_token` → `IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE` |

## Adapter blind spots (Wave 3)

| Pattern | Modules | Operator note |
| --- | --- | --- |
| Sparse file-level `assert.*` on CLI integration tests | mod-hmep-verify | Preflight sees **1** behavior line; most verification is process exit / DB setup — fidelity Pass A cannot resolve without `production_evidence` or adapter v2 |
| Stale inventory `production_path` / `impl_token` | mod-hmep-verify, mod-mps-validate | Tier 3 inventory rows predated token/path audit (same class as Wave 1 `TS-AI-102`…`104`) |
| REQ satisfaction criteria shape | mod-mps-validate | Orchestrator `MISSING_CRITERION` — sibling class to Tier 1 `REQ-TIED_SETUP` criterion_id gaps |

## Success criteria

| ID | Result |
| --- | --- |
| W3-SC-01 | **pass** — 2 input JSON files |
| W3-SC-02 | **pass** — ledger `TS-AI-301`…`302` |
| W3-SC-03 | **pass** — adapter blind spots in ledger summary |
| W3-SC-04 | **pass** — this rollup |
| W3-SC-05 | **pass** — no Tier 3 fixes |

## Verdict

**Wave 3 operational batch complete.** Neither module reached advisory `UNRESOLVED`; both blocked at orchestrator on **confirmed** traceability / REQ-shape gaps. Remediation deferred (`sponsor_pick` for Tier 3+). No product mutations.

## Regression

Not re-run (no product changes). Prior wave battery green on 2026-11-27.