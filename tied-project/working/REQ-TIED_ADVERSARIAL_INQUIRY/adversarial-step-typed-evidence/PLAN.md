---
name: Adversarial step typed evidence
overview: "Close checklist gate hole: per-slug typed evidence for independent oracle, mutation, negative controls, reviewer disposition, and strict eligibility — witness fb-mx15i32b-ysqknd."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/adversarial-step-typed-evidence
refine: complete
refine_plan: "2026-11-29"
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
supersedes_feedback:
  - fb-mx15fjbo-todsva
  - fb-mx15fjbt-dzit5f
client_feedback: fb-mx15i328-x8o9j8
store_feedback: fb-mx15i32b-ysqknd
client_project: clipboard-file-deployment
witness_req: REQ-CSHARP_DEPLOY_APP
amend_reqs:
  - REQ-TIED_ADVERSARIAL_INQUIRY
  - REQ-TIED_CHECKLIST_GATE_ENFORCEMENT
cursor_plan: /Users/fareed/.cursor/plans/feedback_typed_evidence_plan_c8a1344a.plan.md
---

# PLAN — adversarial step typed evidence

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/adversarial-step-typed-evidence/`  
**Sibling (compose):** [mode-b-finding-disposition-pending](../mode-b-finding-disposition-pending/PLAN.md) (B2 tool shipped; **bulk gap** remains)  
**Witness:** store `fb-mx15i32b-ysqknd` · client `fb-mx15i328-x8o9j8` · supersedes `fb-mx15fjbo-todsva` / inbox `fb-mx15fjbt-dzit5f`  
**Artifacts:** [CITDP-Adversarial-Step-Typed-Evidence.yaml](CITDP-Adversarial-Step-Typed-Evidence.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md) · [evidence/witness-index.md](evidence/witness-index.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** slice S1+S3 landed 2026-11-29 (`typed-step-evidence.ts`, bulk informational filter)

**Jev plan-skills adjunct:** skipped — validator contracts are deterministic; Jev sufficiency remains default-off ([REQ-TIED_JEV_CHECKLIST_EVIDENCE_SUFFICIENCY]).  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (refine pass 2026-11-29)

| Item | Choice |
| --- | --- |
| Parent REQ | Child slice under **REQ-TIED_ADVERSARIAL_INQUIRY** (sponsor-selected) |
| Approach | **S1** — extend `validateTracker` with per-slug **typed evidence contracts**; add evidence kinds + checklist slug hooks |
| Rejected | Client-only checklist prose without store validator; new standalone REQ (defer unless LEAP demands split at build) |
| `strict_candidate` rollout | **Warn-only v1** for new `missing_typed_evidence:*` diagnostics; blocking flip requires sponsor waiver row on rollout tracker (costly choice accepted) |
| New slugs | `independent-oracle`, `negative-control` required at **integrated** and **strict_candidate** only |
| Bulk disposition | **Slice B** — `bulk: informational_observed` must exclude non-informational observed rows (closes witness gap 4); coordinates with B2 tool, not duplicate MCP |
| Process separation v1 | **Schema + validator** on `derivation_record` (`deriving_session_id` ≠ `implementing_session_id`); no new MCP derivation tool in v1 |

**Principle:** Markdown paths are pointers, not proof. A completed step must satisfy the **declared kind contract** for its slug and depth.

---

## Problem

Client dogfood on **REQ-CSHARP_DEPLOY_APP** passed **verification** and **close_out** while [docs/tied-adversarial-inquiry-plan.md](../../../../docs/tied-adversarial-inquiry-plan.md) §4.4–4.5 steps were absent from evidence:

| Gap | Witness |
| --- | --- |
| Independent oracle | Tests bound to IMPL sidecar |
| Mutation / fault injection | One ad hoc S-21 write check |
| Negative controls | None recorded |
| Review-gated findings | Bulk disposition; 48 non-informational without per-finding reviewer metadata |
| Strict eligibility | Advisory inquiry receipt used as blocking gate evidence |

**Store root cause:** [`hasStepEvidence`](../../../../mcp-server/src/checklist-validator.ts) is presence-only (any `evidence_refs` entry counts, including `kind: file_path`).

**Bulk root cause (compose):** [`collectObservedFindingIds`](../../../../mcp-server/src/adversarial-inquiry/ledger-replay.ts) + [`finding-disposition.ts`](../../../../mcp-server/src/adversarial-inquiry/finding-disposition.ts) bulk mode map **all** observed ids — not informational-only.

```mermaid
flowchart TB
  subgraph witness [Witness fb-mx15i32b]
    ledger[finding-ledger.jsonl]
    tracker[checklist-tracker.yaml]
    draft[checklist-revision-draft]
  end
  subgraph store [Store slice S1]
    contracts[slug_evidence_contracts]
    validator[validateTypedStepEvidence]
    kinds[derivation_record negative_control_record reviewer_disposition]
  end
  subgraph storeB [Slice B bulk filter]
    bulk[bulk informational_observed only]
  end
  witness --> store
  witness --> storeB
  contracts --> validator
```

---

## Evidence kinds (v1 schema)

| Kind | Required fields (validator) |
| --- | --- |
| `derivation_record` | `req_ids[]`, `arch_ids[]`, `sidecar_not_read: true`, `deriving_session_id`, `derived_cases[]` with `expected` |
| `negative_control_record` | `detector_id`, `control_input`, `must_fail: true`, `observed_result` |
| `reviewer_disposition` | `finding_id`, `reviewer`, `rationale`, `accepted_risk_expires_at` (ISO) |
| `command_evidence` | Existing shape; **required** for `unit-test-red` / `composition-integration` when depth ≥ integrated (mutation row or explicit `no_mutation_rationale` waiver) |

`file_path` allowed only for slugs listed in contract table as `file_path_permitted: true` (e.g. narrative handoff); otherwise `missing_typed_evidence:{slug}`.

Source draft: client [checklist-revision-draft.md](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/working/REQ-CSHARP_DEPLOY_APP/evidence/checklist-revision-draft.md).

---

## Build-plan sequence (slices)

| Slice | Owner module | Outcome |
| --- | --- | --- |
| **0** | Docs + `tied-bundle/docs/agent-req-implementation-checklist.yaml` | Slug definitions + evidence_refs_format documents new kinds |
| **1** | `checklist-validator.ts` | `SLUG_EVIDENCE_CONTRACTS` + `validateTypedStepEvidence` called from `validateTracker` when `depth_tier ≥ integrated` |
| **2** | `checklist-gate-mcp.test.ts`, `checklist-validator.test.ts` | RED fixtures from clipboard tracker pattern (markdown-only refs → fail) |
| **3** | `ledger-replay.ts` / `finding-disposition.ts` | **B:** `collectObservedInformationalFindingIds` for bulk; reject mixed reliability |
| **4** | `adversarial-inquiry-client-checklist.md`, envelope build | Strict eligibility: advisory inquiry cannot satisfy `strict_candidate` blocking paths without `strict_eligibility_record` |
| **5** | LEAP amend REQ/ARCH/IMPL | Pseudo-code blocks in `IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT`, `IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST` |

**Parallel:** [mode-b-finding-disposition-pending](../mode-b-finding-disposition-pending/PLAN.md) close-out may finish independently; Slice **3** must not regress T6/T7 tests — extend T7 for non-informational bulk rejection.

---

## Out of scope (v1)

- Retrofitting clipboard-file-deployment tracker
- Deleting duplicate feedback.yaml rows
- Automated independent-oracle MCP session (process separation is evidence-only)
- Deleting `file_path` kind globally (narrow by contract)

---

## Handoff

**plan_phase:** `pre-implementation`  
**Do next:** `@build-plan` with this folder. Rebuild `mcp-server` dist after implementation; dogfood on clipboard **REQ-CSHARP_DEPLOY_APP** with new typed records.

See [evidence/session-handoff.md](evidence/session-handoff.md) § Plan execution steps.