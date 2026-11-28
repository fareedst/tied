---
name: Tier 2 traceability sponsor_pick (dogfood backlog)
overview: "Sponsor-picked LEAP on REQ↔ARCH traceability gaps and stale dogfood inventory tokens for Wave 2 Mode B blockers TS-AI-201, 202, 204; re-verify three blocked modules."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/tier2-traceability-sponsor-pick
refine: "refine-plan pass 1"
plan_phase: build_complete
wave: 2
depth_tier: minimal
gate_policy: advisory
profile_depth: minimal
checklist_activation_depth: minimal
sub_scope: tier2-traceability-sponsor-pick
change_class: sponsor_pick_traceability_leap
predecessor: tier1-traceability-sponsor-pick
---

# PLAN — Tier 2 traceability sponsor_pick

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — traceability fixes are supporting LEAP)  
**Predecessor:** [Tier 1 traceability sponsor_pick](../tier1-traceability-sponsor-pick/PLAN.md) (`build_complete` · `206504dc`)  
**Ledger rows (sponsor_pick):** `TS-AI-201`, `TS-AI-202`, `TS-AI-204` (`TS-AI-203` observed only — out of slice)  
**Depth:** `minimal` · **gate_policy:** `advisory`

**Jev plan-skills adjunct:** skipped (YAML + dogfood inventory hygiene; no plan-skills tiebreak).  
**Plan process tools adjunct:** skipped (no BBCE slice map).

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| Scope | **Tier 2 traceability blockers** from dogfood Wave 2 (`201`, `202`, `204`) | Reversible |
| `TS-AI-203` | **Out of slice** — already `ok: true` advisory UNRESOLVED; Pass B fidelity deferred | Reversible |
| REQ-201 | Add `traceability.architecture` (+ implementation/tests stubs) on `[REQ-TIED_JEV_DECISION_COPROCESSOR]` detail → `ARCH-TIED_JEV_DECISION_COPROCESSOR` | Reversible |
| REQ-204 | Add `traceability.architecture` on `[REQ-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION]` → `ARCH-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION` | Reversible |
| TS-AI-202 | Remap dogfood **inventory + wave2 input** to `[REQ-TIED_DURABLE_CHECKLIST_CONTROLLER]` / `[IMPL-TIED_DURABLE_CHECKLIST_CONTROLLER]` (test header already names REQ); retire stale `REQ-AGENTSTREAM` / `IMPL-AGENTSTREAM` | **Costly** — cross-artifact inventory hygiene; document in ledger |
| Mode B proof | Re-run Pass A for three blocked modules using [wave2 inputs](../tied-ts-dogfood-study/evidence/wave2/) | Reversible |
| Ledger | `sponsor_pick: Y` on `201`, `202`, `204` after successful re-run | Reversible |
| Tier 3 backlog | **Out of scope** (`301`…`302`, `TS-AI-002`) | Reversible |
| Product TS | No orchestrator/product code changes in v1 slice | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **Tier 2 traceability sponsor_pick** | Post-dogfood LEAP clearing Mode B `MISSING_RECORD` blockers on Tier 2 modules: REQ↔ARCH edges, inventory token hygiene. |
| **Dogfood inventory remap** | Correct `request_token` / `impl_token` in study inventory and frozen Mode B JSON without minting phantom REQ tokens. |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md).

### Problem (current)

- [wave2-evidence.md](../tied-ts-dogfood-study/evidence/wave2-evidence.md): three modules fail at scope loader with **`MISSING_RECORD`**.
- `mod-agentstream-preflight`: `[REQ-TIED_JEV_DECISION_COPROCESSOR]` detail has satisfaction criteria but **no** `traceability.architecture`.
- `mod-agentstream-resume`: input uses absent `REQ-AGENTSTREAM` / `IMPL-AGENTSTREAM`; canonical pair is `[REQ-TIED_DURABLE_CHECKLIST_CONTROLLER]` (production test annotation).
- `mod-dae-citdp-hydration`: `[REQ-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION]` lacks architecture traceability; existing `ARCH-WF_TRIAL_PRODUCT_CITDP_GATE_HYDRATION` index row is not linked from REQ detail.

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 1 | REQ detail YAML: architecture (and minimal implementation) traceability for JEV + WF_TRIAL hydration REQs |
| 2 | Inventory `tied-ts-modules.yaml` + `mod-agentstream-resume-mode-b-input.json` token remap |
| 3 | Mode B re-run ×3; `evidence/wave2-rerun-evidence.md` |
| 4 | `lint_yaml`, `tied_validate_consistency`, `npm test` + `tsc -b`; ledger `201`/`202`/`204` |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-tier2-traceability-sponsor-pick.yaml](CITDP-tier2-traceability-sponsor-pick.yaml)

### Architecture

```mermaid
flowchart LR
  req[REQ detail traceability.architecture]
  inv[dogfood inventory + input JSON]
  orch[project-scope-loader]
  mb[Mode B Pass A x3]
  led[quality improvement ledger]
  req --> orch
  inv --> orch
  orch --> mb --> led
```

### Traceability shape (Slice 1)

Mirror `[REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]` pattern:

- `traceability.architecture`: at least one ARCH token (first entry used by scope loader).
- `traceability.implementation`: IMPL token aligned to Mode B `impl_token` in input JSON.
- Do not change satisfaction criterion text unless `criterion_id` backfill is required after dispatch (use existing `id` fields where present).

### Costly choices (surface at build)

| Choice | Consequence |
| --- | --- |
| Mint `REQ-AGENTSTREAM` alias token | Pollutes registry; violates remap-over-mint policy |
| Remap resume module to `REQ-AGENTSTREAM_CLAUDE_WF_PARITY` | Weaker test↔REQ binding than `REQ-TIED_DURABLE_CHECKLIST_CONTROLLER` |
| Edit wave2 inputs without inventory | Drift between charter table and JSON paths |
| Batch-fix Tier 3 in same slice | Scope creep |

---

## Build-plan scope

**`@build-plan` authorization:** Project REQ YAML (Slices 1–2 inventory); verification Slice 3–4; no product TypeScript except optional RED fixture.

1. Apply Slice 1–2 via MCP/`tied-cli` + `lint_yaml`.
2. `npm run build` under `mcp-server/`; re-run three Wave 2 blocker inputs.
3. Update [TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md](../tied-ts-dogfood-study/TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md) rows `201`, `202`, `204`.
4. `tied_validate_consistency` before traceable commit.

---

## Do next

**`@build-plan`** on this PLAN (Slices 1–4). No Pass B inline evidence for `TS-AI-203` in this slice.