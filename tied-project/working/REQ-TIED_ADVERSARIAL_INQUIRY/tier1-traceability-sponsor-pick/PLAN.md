---
name: Tier 1 traceability sponsor_pick (dogfood backlog)
overview: "Sponsor-picked LEAP on REQ-TIED_SETUP satisfaction criterion ids and IMPL-REQUEST_EVIDENCE_ENVELOPE sidecar index link; re-verify Wave 1 Mode B blockers TS-AI-105…108."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/tier1-traceability-sponsor-pick
refine: "refine-plan pass 1"
plan_phase: pre-implementation
wave: 1
depth_tier: minimal
gate_policy: advisory
profile_depth: minimal
checklist_activation_depth: minimal
sub_scope: tier1-traceability-sponsor-pick
change_class: sponsor_pick_traceability_leap
predecessor: tied-ts-dogfood-study
---

# PLAN — Tier 1 traceability sponsor_pick

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — traceability fixes are supporting LEAP)  
**Predecessor:** [TIED TS dogfood study](../tied-ts-dogfood-study/PLAN.md) (`post-wave4-closed`)  
**Ledger rows (sponsor_pick):** `TS-AI-105`…`108`  
**Depth:** `minimal` · **gate_policy:** `advisory`

**Jev plan-skills adjunct:** skipped (TIED YAML + orchestrator unblock; no plan-skills tiebreak).  
**Plan process tools adjunct:** skipped (no BBCE slice map).

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| Scope | **All Tier 1 traceability** backlog from dogfood Wave 1 (`105`…`108`) | Reversible |
| REQ fix | Backfill stable **`criterion_id`** on `[REQ-TIED_SETUP]` satisfaction criteria (24 rows missing id today; keep existing `SC-DISPOSABLE-OUT-PATH` **id**) | **Costly** — wide REQ edit; `tied_validate_consistency` + `lint_yaml` |
| IMPL fix | Add `essence_pseudocode_path` on `[IMPL-REQUEST_EVIDENCE_ENVELOPE]` **index** row → existing sidecar | Reversible |
| Mode B proof | Re-run Pass A for four blocked modules using [wave1 inputs](../tied-ts-dogfood-study/evidence/wave1/) | Reversible |
| Ledger | Set `sponsor_pick: Y`; move rows to **addressed** after successful re-run | Reversible |
| Tier 2–3 backlog | **Out of scope** (`201`…`204`, `301`…`302`, `TS-AI-002`) | Reversible |
| Methodology bundle | Edit **project** `tied-project/requirements/` only; no `tied-bundle/` REQ mutation in v1 slice | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **Tier 1 traceability sponsor_pick** | Post-dogfood LEAP slice clearing Mode B orchestrator blockers on Tier 1 MCP modules tied to `REQ-TIED_SETUP` and envelope IMPL index shape. |
| **criterion_id backfill** | Assign stable ids so `project-orchestrator` `extractCriteria` passes (`criterion_id` \| `criterionId` \| `id` + criterion text). |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (TIED TS dogfood study row — sponsor_pick follow-on).

### Problem (current)

- Dogfood Wave 1: `mod-yaml-loader`, `mod-yaml-canonicalizer`, `mod-consistency-validate` fail with **`INVALID_CANONICAL_RECORD`** because most `[REQ-TIED_SETUP]` satisfaction criteria lack ids ([wave1-evidence.md](../tied-ts-dogfood-study/evidence/wave1-evidence.md)).
- `mod-envelope` fails with **`MISSING_BLOCK`** because the IMPL index omits `essence_pseudocode_path` while sidecar headings exist.

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 1 | `criterion_id` on each `[REQ-TIED_SETUP]` satisfaction criterion (25 total; 1 existing `id` normalized to `criterion_id` if needed) |
| 2 | `implementation-decisions.yaml` index: `essence_pseudocode_path: implementation-decisions/IMPL-REQUEST_EVIDENCE_ENVELOPE-pseudocode.md` |
| 3 | Mode B re-run ×4; ledger `TS-AI-105`…`108` updated; optional `wave1-rerun-evidence.md` |
| 4 | `tied_validate_consistency`, `lint_yaml` on touched YAML; `npm test` + `tsc -b` |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-tier1-traceability-sponsor-pick.yaml](CITDP-tier1-traceability-sponsor-pick.yaml)

### Architecture

```mermaid
flowchart LR
  req[REQ-TIED_SETUP detail YAML]
  impl[IMPL index essence_pseudocode_path]
  orch[project-orchestrator extractCriteria]
  mb[Mode B Pass A x4]
  led[quality improvement ledger]
  req --> orch
  impl --> orch
  orch --> mb --> led
```

### ID convention (Slice 1)

- Pattern: `SC-TIED-SETUP-###` with `###` zero-padded order in file (`001`…`025`).
- Existing row `id: SC-DISPOSABLE-OUT-PATH` → add `criterion_id: SC-DISPOSABLE-OUT-PATH` (retain `id` or migrate to single field per lint — prefer **`criterion_id`** as canonical orchestrator field).
- **Do not** change criterion text or metrics except where lint requires quoting.

### Costly choices (surface at build)

| Choice | Consequence |
| --- | --- |
| Relax orchestrator instead of REQ LEAP | Hides canonical-record gap; violates dogfood finding |
| Edit `tied-bundle/` inherited REQ | Violates `[PROC-TIED_METHODOLOGY_READONLY]` in client workflow |
| Batch-fix Tier 2–3 REQ tokens in same slice | Scope creep; separate PLAN |

---

## Build-plan scope

**`@build-plan` authorization:** TIED YAML mutations in Slices 1–2; verification in Slice 3; no adapter v2.

1. RED/contract test (optional): fixture asserting orchestrator accepts backfilled REQ shape.
2. Apply Slice 1–2 YAML via MCP/`tied-cli` + `lint_yaml`.
3. `npm run build` under `mcp-server/`; re-run four Mode B inputs.
4. Update [TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md](../tied-ts-dogfood-study/TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md) rows `105`…`108`.
5. `tied_validate_consistency` before traceable commit.

---

## Do next

**`@build-plan`** on this PLAN (Slices 1–4). Do not edit product TypeScript except tests added in strict TDD if a regression test is authored first.