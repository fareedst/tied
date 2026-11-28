---
name: TIED TypeScript adversarial inquiry dogfood study
overview: "Phased Mode B inquiry over store TypeScript (mcp-server plus repo .test.ts paths); selective tiers; single TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md; ledger-first fixes for Tier 0–1 or sponsor-picked rows."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study
refine: "refine-plan pass 2 (wave 1)"
plan_phase: post-wave3-closed
wave: 3
depth_tier: minimal
gate_policy: advisory
profile_depth: minimal
checklist_activation_depth: minimal
inquiry_wave_depth: "Tier 0-2 operational Mode B; not integrated activation until sponsor upgrade after Wave 0"
sub_scope: tied-ts-dogfood-study
change_class: store_dogfood_study
---

# PLAN — TIED TypeScript adversarial inquiry dogfood study

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — no new REQ token)  
**Predecessor:** [TypeScript Mode B](../typescript-mode-b/PLAN.md) (adapter built; slice 5 store smoke deferred)  
**Checklist depth:** `minimal` (ledger-first; no integrated activation claim at refine) · **Inquiry waves:** Tier 0–2 run Mode B operationally · Tier 3–4 lighter · **gate_policy:** `advisory`

**Jev plan-skills adjunct:** skipped (operational dogfood study; no plan-skills vocabulary tiebreak required).  
**Plan process tools adjunct:** skipped (no BBCE slice-map; study is observational with selective Tier 0–1 remediation).

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| REQ tracking | Existing `[REQ-TIED_ADVERSARIAL_INQUIRY]` sub-scope only | Reversible |
| TS corpus scope | `mcp-server/` primary; repo-root `scripts/` / `tools/` when `.test.ts` exists | Reversible |
| Single tracker | `TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md` only (rows: insufficiency → address → improvement) | Reversible |
| Remediation policy | **Ledger-first** — fix Tier 0–1 or **sponsor_pick** rows only | Reversible |
| Mode | **Mode B** primary; Mode A fallback on `MISSING_RECORD` / ARCH gap | Reversible |
| `project_root` | Repository root (parent of `tied-project/`) | Reversible |
| Integrated activation | Optional; study success does not require `sub-adversarial-inquiry-pass` | Reversible |
| Adapter v1 scope | Do not expand javascript adapter matrix during study; log gaps in ledger | **Costly** if expanded mid-study |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **TIED TS dogfood study** | Store program applying JavaScript Mode B to selected `mcp-server` modules; sub-scope `tied-ts-dogfood-study`. |
| **quality improvement ledger** | Single markdown file listing `TS-AI-###` rows with insufficiency, address, improvement, disposition. |
| **ledger-first remediation** | Record all findings; implement only Tier 0–1 auto-fix or sponsor-picked rows. |
| **study wave** | Bounded operator batch (Wave 0–4) with shared `run_id` prefix. |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (TIED TS dogfood study row).

### Problem (current)

- JavaScript Mode B adapter ships ([typescript-mode-b](../typescript-mode-b/evidence/session-handoff.md)) but **store dogfood on `mcp-server/**/*.test.ts` is unrecorded**.
- No prioritized map of which TS modules merit inquiry first.
- No single sponsor-facing rollup of **what was insufficient**, **how addressed**, **what improved**.

### Desired (summary)

| Wave | Deliverable |
| --- | --- |
| 0 | Tier 0 smoke on `mcp-server/src/adversarial-inquiry/*.test.ts`; `evidence/store-smoke-evidence.md`; ledger seeded |
| 0b | `inventory/tied-ts-modules.yaml` (~25–40 selected modules, scored) |
| 1 | Tier 1 core MCP modules — Mode B runs + ledger rows |
| 2 | Tier 2 agentstream/DAE — ledger rows; fixes sponsor-pick only |
| 3 | Tier 3 statistical sample — adapter gap metrics in ledger summary |
| 4 | Roll up ledger; JS Mode B operator section in `docs/adversarial-inquiry-adoption.md` |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-tied-ts-dogfood-study.yaml](CITDP-tied-ts-dogfood-study.yaml) · Ledger: [TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md](TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md)

### Architecture

```mermaid
flowchart LR
  inv[inventory tied-ts-modules.yaml]
  mcp[tied_adversarial_inquiry_run Mode B]
  local[tied-bundle/working adversarial-inquiry artifacts]
  ledger[TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md]
  fix[Selective Tier 0-1 LEAP or TDD]
  inv --> mcp --> local --> ledger --> fix
```

### Priority tiers

| Tier | Representative modules | Inquiry depth | Auto-fix |
| --- | --- | --- | --- |
| 0 | `mcp-server/src/adversarial-inquiry/*` | Integrated 3-phase | Yes |
| 1 | orchestrator, checklist-integration, scope-validation, gate MCP tools, yaml-loader, consistency-validate, request-evidence-envelope | Integrated | Yes |
| 2 | `packages/agentstream` (preflight, resume, instruction-contract), `dae/citdp-gate-hydration`, `checklist-validator` | One test file per submodule | Sponsor pick |
| 3 | harness-eval, markdown-process-semantics, remaining `src/tools/*-mcp.test.ts` | Minimal / verification only | Deferred |
| 4 | e2e, mega composition tests, working-study scripts | Proof boundary doc; Mode A if needed | Observe-only |

### Unchanged behavior

- javascript adapter v1 matrix and Go/Ruby/C# regression fixtures.
- Advisory gate policy — findings do not block merges.
- Methodology `tied-bundle/` YAML remains amend-only for adapter work (out of scope unless Tier 0–1 finding requires LEAP).

### Non-goals

- Full Mode B pass on all ~426 `*.test.ts` files.
- Claiming global integrated `close_out` for entire MCP on this study alone.
- New REQ token or typescript classifier split from `javascript`.
- Running Vitest/Jest in CI inside inquiry.

### Falsification (CITDP)

- Tier 0 smoke produces zero `javascript-node-test` behavior observations on supported `assert.*` lines.
- Tier 1 module listed in inventory never receives a ledger row after Wave 1.
- Confirmed Tier 0–1 finding lacks `address` or `improvement` at study close.

### Costly choices (surface at build)

| Choice | Consequence |
| --- | --- |
| `close_out` activation for full repo | Operator friction; gate pairing on every phase |
| Adapter v2 mid-study | Scope creep; separate amendment PLAN |
| Fix Tier 3+ without sponsor_pick | Violates ledger-first policy |

---

## Build-plan scope (this sub-scope)

**`@build-plan` here means study execution**, not new adapter slices:

1. Materialize inventory and run Wave 0 smoke (closes typescript-mode-b slice 5 deferred item).
2. Execute Waves 1–2 inquiry + ledger triage; remediate confirmed Tier 0–1 only.
3. Wave 3 sample + Wave 4 synthesis and adoption doc update.
4. `tied_validate_consistency` before traceable commit.

Product code changes are **in scope only** when a ledger row is confirmed and Tier 0–1 (or sponsor_pick).

---

## Wave 1 (refine pass 2 — current)

**Tier 1 core MCP** — 8 modules; detail [test-strategy-wave1.md](test-strategy-wave1.md).

| Step | Owner |
| --- | --- |
| Preflight adapter per `test_path` | build-plan |
| Mode B Pass A (no production_evidence) | build-plan |
| Ledger triage | build-plan + sponsor |
| Tier 1 fix only if `confirmed` | build-plan |

**Commits (Wave 0 closed):** `528d2fd6`, `38e2cca5`.

## Do next

**`@close-out`** Wave 3 per [test-strategy-wave3.md](test-strategy-wave3.md) and [wave3-evidence.md](evidence/wave3-evidence.md); then **`@build-plan`** Wave 4 rollup.

Do **not** start product mutations without ledger `sponsor_pick`.