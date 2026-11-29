---
name: Per-run adversarial inquiry artifact isolation
overview: "Slice Q — nested phase/run directories for tied_adversarial_inquiry_run; witness fb-mx16xpys-g208y4."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/per-run-artifact-isolation
refine: complete
refine_plan: "2026-11-29"
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
client_feedback: fb-mx16xpys-g208y4
store_feedback: fb-mx16ykdi-oog2pw
client_project: clipboard-file-deployment
witness_req:
  - REQ-CSHARP_DEPLOY_APP
  - REQ-LARGE_PAYLOAD_FETCH
amend_reqs:
  - REQ-TIED_ADVERSARIAL_INQUIRY
  - REQ-TIED_CHECKLIST_GATE_ENFORCEMENT
cursor_plan: /Users/fareed/.cursor/plans/per-run_inquiry_artifacts_c83520f9.plan.md
---

# PLAN — per-run adversarial inquiry artifact isolation (Slice Q)

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/per-run-artifact-isolation/`  
**Witness:** client `fb-mx16xpys-g208y4` · store `fb-mx16ykdi-oog2pw` · [inbox body](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx16ykdi-oog2pw.md)  
**Artifacts:** [CITDP-REQ-TIED_ADVERSARIAL_INQUIRY-sliceQ.yaml](CITDP-REQ-TIED_ADVERSARIAL_INQUIRY-sliceQ.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md) · [evidence/witness-index.md](evidence/witness-index.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Parent:** [REQ-TIED_ADVERSARIAL_INQUIRY](../../) (Slice P delivered phase isolation; Slice Q delivers same-phase re-run isolation)

**Jev plan-skills adjunct:** skipped — path resolution and pairing rules are deterministic ([REQ-TIED_JEV_CHECKLIST_EVIDENCE_SUFFICIENCY]).  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (refine pass 2026-11-29)

| Item | Choice |
| --- | --- |
| Parent REQ | Child slice **Q** under **[REQ-TIED_ADVERSARIAL_INQUIRY]** |
| Layout | **`phase-{phase}/run-{run_id}/`** when both `phase` and `run_id` are bound (reversible; preserves Slice P gate prefix rules) |
| Rejected | Flat `run-{run_id}/` at inquiry root (breaks `validateArtifactPath` phase contract without broad pairing rewrite) |
| Rejected | Auto-generated `run_id` when omitted (v1 keeps legacy phase-dir overwrite; docs warn on re-runs) |
| Optional MCP | Expose bounded **`artifact_root`** on `tied_adversarial_inquiry_run` (existing `artifactRoot` in `resolveArtifactPaths`) |
| Amend stack | **REQ-TIED_ADVERSARIAL_INQUIRY** + **REQ-TIED_CHECKLIST_GATE_ENFORCEMENT** (collector + pairing); IMPL **IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST** pseudo-code |

**Principle:** **`run_id`** is identity for activation pairing; without a distinct run directory, a second Mode B pass in the same phase **clobbers** snapshots and **mixes** ledger lines.

---

## Problem

| Symptom | Mechanism |
| --- | --- |
| Gate / obligation JSON lost on re-run | `atomicWrite` to fixed `phase-{phase}/` paths |
| Incomparable Mode B iterations | Only last `gate-result.json` survives (gitignored `tied-bundle/working/`) |
| Mixed findings across runs | `appendLedger` on shared `finding-ledger.jsonl` |

**Code:** [`resolveArtifactPaths`](../../../../mcp-server/src/adversarial-inquiry/checklist-integration.ts) ignores `runId` for directory selection.

**Witness:** clipboard **REQ-CSHARP_DEPLOY_APP** (three phases re-run); **REQ-LARGE_PAYLOAD_FETCH** (four IMPL blocks → four runs, one directory).

```mermaid
flowchart TB
  subgraph today [Today]
    A[run_id=A] --> D[phase-verification/]
    B[run_id=B] --> D
  end
  subgraph sliceQ [Slice Q]
    A2[run_id=A] --> DA[phase-verification/run-A/]
    B2[run_id=B] --> DB[phase-verification/run-B/]
  end
```

---

## Desired behavior

| Inputs | Authoritative directory | Ledger |
| --- | --- | --- |
| `phase` + `run_id` | `working/{REQ}/adversarial-inquiry/phase-{phase}/run-{sanitized_run_id}/` | Fresh file per run dir (no cross-run append) |
| `phase` only | `phase-{phase}/` (Slice P legacy) | Overwrite snapshots + append ledger |
| `artifact_root` | Bounded under inquiry tree (`UNSAFE_ARTIFACT_PATH` if escape) | Same as resolved dir |

**Call sites to thread `runId`:** [`collectChecklistActivation`](../../../../mcp-server/src/checklist-activation-collect.ts), [`applyFindingDisposition`](../../../../mcp-server/src/adversarial-inquiry/finding-disposition.ts), [`validateArtifactPath`](../../../../mcp-server/src/checklist-validator.ts) (accept `phase-{phase}/run-*/`).

**Operator rule:** pass a **unique `run_id`** per comparative Mode B iteration (e.g. `large-payload-impl-block-2-2026-11-29`).

---

## Build-plan sequence

| Slice | Module | Outcome |
| --- | --- | --- |
| **0** | TIED LEAP | REQ criterion + IMPL pseudo-code blocks `SANITIZE_RUN_ID`, `RESOLVE_ARTIFACT_PATHS` + collector/disposition |
| **1** | `checklist-integration.ts` | `sanitizeRunIdSegment`, `resolveArtifactPaths({ runId })`, persist thread |
| **2** | Tests RED → GREEN | `checklist-integration.test.ts` two-run same phase; unsafe run_id |
| **3** | `checklist-activation-collect.ts` + tests | Collect from nested run dir; `missing_phase_directory` when only wrong run subtree |
| **4** | `checklist-validator.ts` | Pairing accepts nested paths |
| **5** | `finding-disposition.ts` + tests | Disposition targets run-scoped ledger |
| **6** | `tools/index.ts` | Optional `artifact_root` on MCP schema |
| **7** | Docs | [`docs/adversarial-inquiry-adoption.md`](../../../../docs/adversarial-inquiry-adoption.md), client checklist, checklist template `operator_evidence` path example |
| **8** | Vocab | **per-run artifact directory** recorded in [`fidelity-research.md`](../../../vocab/fidelity-research.md) |

---

## Out of scope (v1)

- Migrating existing flat `phase-{phase}/` artifacts into `run-*` children
- Splitting already-mixed client ledgers
- Envelope auto-rewire for all historical artifact paths in client repos

---

## Handoff

**plan_phase:** `post-build`  
**Do next:** Rebuild `mcp-server/dist` and restart MCP; dogfood two `run_id`s on client; `@close-out` for LEAP + integrated gates when ready.

**Costly choice accepted:** nesting under **phase** (not flat `run-*` at inquiry root) — operators must supply **distinct `run_id`** on every run they need to compare.